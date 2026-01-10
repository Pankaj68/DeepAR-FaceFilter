const DeepARController = (() => {
  let deepAR = null;

  async function init() {
    deepAR = await deepar.initialize({
      licenseKey: DeepARModel.licenseKey,
      previewElement: document.getElementById(DeepARModel.previewElementId),
      effect: DeepARModel.effectPath
    });

    console.log('DeepAR initialized');
  }

  return { init };
})();
