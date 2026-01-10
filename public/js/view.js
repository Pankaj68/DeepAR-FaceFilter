document.addEventListener('DOMContentLoaded', () => {
  if (!window.DeepARController) {
    console.error('DeepARController not loaded');
    return;
  }

  DeepARController.init();
});
