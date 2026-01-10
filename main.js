(async function () {
  const deepAR = await deepar.initialize({
    licenseKey: 'c76cca8d673e24d850e9b921eab666053a78f9c2d570dd2b7c99a38d4befc018b910fd581081f154',
    previewElement: document.getElementById('deepar-div'),
    effect: './effects/Vendetta_Mask.deepar'
  });

  console.log('DeepAR initialized');
})();
