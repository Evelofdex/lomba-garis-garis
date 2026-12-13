(function (root, factory) {
  const data = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = data;
  } else {
    root.DUMMY_DATA = data;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const imageAssets = [
    'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=80',
  ];

  const products = [
    {
      id: 'signature',
      name: "C'Sweet Signature QQ Bowl",
      description: 'QQ Ball ubi & taro, dua jelly, boba karamel, kacang merah, dan kuah susu lembut.',
      price: 38000,
      tone: 'apricot',
      image: imageAssets[0],
      // badge: 'ONLINE ONLY',
      illustration: 'signature',
    },
    {
      id: 'taro',
      name: 'Taro & Velvet Milk Bowl',
      description: 'Ekstra QQ Ball taro, jelly taro, kacang merah, dan susu velvet yang lembut.',
      price: 35000,
      tone: 'lilac',
      image: imageAssets[1],
      // badge: 'awidbuawuibdawnd',
      illustration: 'taro',
    },
    {
      id: 'custom',
      name: 'Racik Bowl Sendiri',
      description: 'Susun sendiri: pilih kuah susu, dua jenis QQ Ball, dan tiga topping favoritmu.',
      price: 40000,
      tone: 'cream',
      image: imageAssets[2],
      illustration: 'custom',
    },
  ];

  const toppingOptions = [
    'Jelly Taro',
    'Jelly Chrysanthemum',
    'Boba Karamel',
    'Kacang Merah',
    'Buah Longan',
    'Cincau Hitam',
  ];

  const customBowlOptions = {
    bases: ['Kuah susu lembut spesial'],
    qqBalls: ['Ubi oren + Taro'],
  };

  const orders = [];

  return {
    imageAssets,
    products,
    toppingOptions,
    customBowlOptions,
    orders,
  };
});
