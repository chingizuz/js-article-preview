// script.js — robust share toggle logic with accessibility + outside click + Escape

(function () {
  // Find all share containers so this works for multiple cards
  const shareContainers = document.querySelectorAll('.share');

  if (!shareContainers || shareContainers.length === 0) return;

  shareContainers.forEach((share) => {
    const button = share.querySelector('.button-share');
    const panel = share.querySelector('.social-media');

    // If expected elements are missing, skip this share block
    if (!button || !panel) return;

    // Ensure initial aria state
    button.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');

    // Toggle function
    const toggle = (open) => {
      const isOpen = typeof open === 'boolean' ? open : !button.classList.contains('social-active');

      if (isOpen) {
        button.classList.add('social-active');
        panel.classList.add('social-active');
        button.setAttribute('aria-expanded', 'true');
        panel.setAttribute('aria-hidden', 'false');

        // Add listeners for closing
        document.addEventListener('click', outsideClickHandler);
        document.addEventListener('keydown', escKeyHandler);
      } else {
        button.classList.remove('social-active');
        panel.classList.remove('social-active');
        button.setAttribute('aria-expanded', 'false');
        panel.setAttribute('aria-hidden', 'true');

        document.removeEventListener('click', outsideClickHandler);
        document.removeEventListener('keydown', escKeyHandler);
      }
    };

    // Click the button: toggle just this panel
    button.addEventListener('click', (evt) => {
      evt.stopPropagation();
      toggle();
    });

    // Close when clicking outside (but allow clicks inside the panel)
    function outsideClickHandler(e) {
      if (!share.contains(e.target)) {
        toggle(false);
      }
    }

    // Close on Escape
    function escKeyHandler(e) {
      if (e.key === 'Escape' || e.key === 'Esc') {
        toggle(false);
      }
    }

    // Optional: keyboard support to open with Enter/Space when focused
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
})();
