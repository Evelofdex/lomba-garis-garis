const crypto = require('crypto');
const express = require('express');
const { Product } = require('../model');

function getMidtransBaseUrl() {
  return process.env.MIDTRANS_IS_PRODUCTION === 'true'
    ? 'https://api.midtrans.com'
    : 'https://api.sandbox.midtrans.com';
}

function getMidtransAuthHeader() {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return null;
  return 'Basic ' + Buffer.from(`${serverKey}:`).toString('base64');
}

function mapMidtransStatus(transactionStatus) {
  if (transactionStatus === 'settlement' || transactionStatus === 'capture') {
    return 'paid';
  }
  if (transactionStatus === 'expire' || transactionStatus === 'cancel' || transactionStatus === 'deny') {
    return 'failed';
  }
  return 'pending';
}

module.exports = function createOrdersRouter(isDbReady) {
  const router = express.Router();
  const orders = [];

  router.get('/orders', (req, res) => {
    res.json(orders);
  });

  router.post('/orders', async (req, res) => {
    const { customer_name, whatsapp, address, items } = req.body;

    if (!customer_name || !whatsapp || !address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Data pesanan tidak lengkap' });
    }

    if (!isDbReady()) {
      return res.status(503).json({ error: 'Database belum siap' });
    }

    const authHeader = getMidtransAuthHeader();
    if (!authHeader) {
      return res.status(500).json({ error: 'MIDTRANS_SERVER_KEY belum diatur di .env' });
    }

    try {
      const productIds = [...new Set(items.map((item) => item.id))];
      const dbProducts = await Product.findAll({ where: { id: productIds } });
      const productMap = new Map(dbProducts.map((p) => [p.id, p]));

      const resolvedItems = [];
      let grossAmount = 0;

      for (const item of items) {
        const dbProduct = productMap.get(item.id);
        if (!dbProduct) {
          return res.status(400).json({ error: `Produk tidak ditemukan: ${item.id}` });
        }
        grossAmount += dbProduct.price;
        resolvedItems.push({
          id: dbProduct.id,
          product_name: dbProduct.name,
          price: dbProduct.price,
          topping: item.topping || null,
          broth: item.broth || null,
        });
      }

      const orderCode = `CS-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
      const itemDetails = resolvedItems.map((item) => {
        const opts = [item.topping, item.broth].filter(Boolean).join(', ');
        return {
          id: item.id,
          price: item.price,
          quantity: 1,
          name: (opts ? `${item.product_name} (${opts})` : item.product_name).slice(0, 50),
        };
      });

      const midtransRes = await fetch(`${getMidtransBaseUrl()}/v2/charge`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: authHeader,
        },
        body: JSON.stringify({
          payment_type: 'qris',
          qris: {
            acquirer: 'gopay',
          },
          transaction_details: {
            order_id: orderCode,
            gross_amount: grossAmount,
          },
          item_details: itemDetails,
          customer_details: {
            first_name: customer_name,
            phone: whatsapp,
          },
          custom_expiry: {
            expiry_duration: 15,
            unit: 'minute',
          },
        }),
      });

      const midtransData = await midtransRes.json();
      if (!midtransRes.ok || (midtransData.status_code && !midtransData.status_code.startsWith('20'))) {
        return res.status(502).json({
          error: midtransData.status_message || 'Gagal membuat QRIS Midtrans',
        });
      }

      const qrAction = Array.isArray(midtransData.actions)
        ? midtransData.actions.find((a) => a.name === 'generate-qr-code')
        : null;

      const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

      const newOrder = {
        id: orders.length + 1,
        order_code: orderCode,
        customer_name,
        whatsapp,
        address,
        items: resolvedItems,
        total: grossAmount,
        status: 'pending',
        qr_code_url: qrAction ? qrAction.url : null,
        qr_string: midtransData.qr_string || null,
        expires_at: expiresAt,
        created_at: new Date().toISOString(),
      };

      orders.push(newOrder);

      res.json({
        success: true,
        orderCode,
        total: grossAmount,
        qrCodeUrl: newOrder.qr_code_url,
        qrString: newOrder.qr_string,
        expiresAt,
      });
    } catch (err) {
      console.error('Midtrans QRIS charge error:', err);
      res.status(500).json({ error: 'Terjadi kesalahan saat memproses pembayaran' });
    }
  });

  router.get('/orders/:orderCode/status', async (req, res) => {
    const { orderCode } = req.params;
    const order = orders.find((o) => o.order_code === orderCode);
    if (!order) {
      return res.status(404).json({ error: 'Pesanan tidak ditemukan' });
    }

    const authHeader = getMidtransAuthHeader();
    if (!authHeader) {
      return res.json({ orderCode, status: order.status });
    }

    try {
      const statusRes = await fetch(`${getMidtransBaseUrl()}/v2/${encodeURIComponent(orderCode)}/status`, {
        headers: {
          Accept: 'application/json',
          Authorization: authHeader,
        },
      });
      const statusData = await statusRes.json();
      if (statusRes.ok && statusData.transaction_status) {
        order.status = mapMidtransStatus(statusData.transaction_status);
      }
      res.json({
        orderCode,
        status: order.status,
        transactionStatus: statusData.transaction_status || null,
      });
    } catch (err) {
      res.status(500).json({ error: 'Gagal memeriksa status pembayaran' });
    }
  });

  router.post('/orders/midtrans-notification', (req, res) => {
    const { order_id, status_code, gross_amount, signature_key, transaction_status } = req.body || {};
    const serverKey = process.env.MIDTRANS_SERVER_KEY;

    if (!serverKey || !order_id || !status_code || !gross_amount || !signature_key) {
      return res.status(400).json({ error: 'Invalid notification payload' });
    }

    const expectedSig = crypto
      .createHash('sha512')
      .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
      .digest('hex');

    if (expectedSig !== signature_key) {
      return res.status(403).json({ error: 'Invalid signature' });
    }

    const order = orders.find((o) => o.order_code === order_id);
    if (order) {
      order.status = mapMidtransStatus(transaction_status);
    }

    res.json({ received: true });
  });

  return router;
};
