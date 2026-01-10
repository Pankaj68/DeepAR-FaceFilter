document.addEventListener('DOMContentLoaded', () => {
  console.log('view.js loaded');

  if (!window.DeepARController) {
    console.error('DeepARController not loaded');
    return;
  }

  DeepARController.init();
});
