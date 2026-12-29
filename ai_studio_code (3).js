  window.handleAndroidBack = function() {
    if (modalBackdrop.classList.contains('open')) {
      closeModal();
      return true;
    }
    if (ui.activeTab !== 'home') {
      switchTab('home');
      return true;
    }
    return false;
  };