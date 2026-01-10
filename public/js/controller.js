console.log('controller.js loaded');

window.DeepARController = (() => {
  let deepAR = null;

  async function init() {
    console.log('DeepARController.init called');

    deepAR = await deepar.initialize({
      licenseKey: window.DeepARModel.licenseKey,
      previewElement: document.getElementById(window.DeepARModel.previewElementId),
      effect: window.DeepARModel.effectPath
    });

    console.log('DeepAR initialized successfully');
  }

  async function changeEffect(effectPath) {
    if (!deepAR) return;
    await deepAR.switchEffect(0, effectPath, true);
  }

  return {
    init,
    changeEffect
  };
})();
