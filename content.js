/**
 * YouTube Shorts Blocker
 * Removes Shorts sections from home feed and Shorts icon from sidebar
 * Author: Senior Frontend Dev (15+ YOE) style
 */

(function blockShortsContent() {
  const SELECTORS = {
    shortsSection: 'ytd-rich-shelf-renderer:has(a[href^="/shorts"])',
    shortsSidebarIcon: 'ytd-mini-guide-entry-renderer a[title="Shorts"], ytd-guide-entry-renderer a[title="Shorts"]'
  };

  /**
   * Remove elements matching a selector
   * @param {string} selector
   */
  function removeElements(selector) {
    document.querySelectorAll(selector).forEach(el => {
      if (!el.dataset.shortsRemoved) {
        el.style.display = 'none';
        el.dataset.shortsRemoved = "true";
        console.debug(`[Shorts Blocker] Removed element: ${selector}`, el);
      }
    });
  }

  function removeAllShorts() {
    removeElements(SELECTORS.shortsSection);
    removeElements(SELECTORS.shortsSidebarIcon);
  }

  // Observe DOM changes for dynamically loaded YouTube content
  const observer = new MutationObserver(removeAllShorts);

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Initial run
  removeAllShorts();
})();
