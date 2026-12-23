(function (root, factory) {
  const data = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = data;
  } else {
    root.DUMMY_DATA = data;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const imageAssets = [
    'images/ally_bangke.jpeg',
    'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=80',
  ];

  const products = [
    {
      id: 'signature',
      name: "C'Sweet Signature C'Sweet Bowl",
      description: "C'Sweet ubi & taro, dua jelly, boba karamel, kacang merah, dan kuah susu lembut.",
      price: 38000,
      tone: 'apricot',
      image: imageAssets[0],
      // badge: 'ONLINE ONLY',
      illustration: 'signature',
    },
    {
      id: 'signature_and_topping',
      name: "C'Sweet bowl & Nata de coco",
      description: "C'Sweet signature Extra dengan tambahan topping nata de coco yang kenyal dan enak.",
      price: 35000,
      tone: 'lilac',
      image: imageAssets[1],
      // badge: 'awidbuawuibdawnd',
      illustration: 'signature_and_topping',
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
