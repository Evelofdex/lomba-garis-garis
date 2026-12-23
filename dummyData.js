(function (root, factory) {
  const data = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = data;
  } else {
    root.DUMMY_DATA = data;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const imageAssets = [
    'images/signature.jpeg',
    'images/signature_and_topping.jpeg',
  ];

  const products = [
    {
      id: 'signature',
      name: "C'Sweet Signature C'Sweet Bowl",
      description: "C'Sweet ubi & taro, dua jelly, boba karamel, kacang merah, dan kuah susu lembut.",
      price: 38000,
      tone: 'apricot',
      image: imageAssets[0],
      illustration: 'signature',
    },
    {
      id: 'signature_and_topping',
      name: "C'Sweet bowl & Nata de coco",
      description: "C'Sweet signature Extra dengan tambahan topping nata de coco yang kenyal dan enak.",
      price: 35000,
      tone: 'lilac',
      image: imageAssets[1],
      illustration: 'signature_and_topping',
    },
  ];

  const orders = [];

  return {
    imageAssets,
    products,
    orders,
  };
});
