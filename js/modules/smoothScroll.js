/**
 * Smooth-scrolling for anchor links within the navigation.
 */

function scrollToElement(targetElement, offset) {
    if (!targetElement) return;
    window.scrollTo({
        top: targetElement.offsetTop - (offset || 80),
        behavior: 'smooth'
    });
}

function initSmoothScroll(navAnchors, navUlEl, offset) {
    if (!navAnchors) return;
    navAnchors.forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var targetElement = document.querySelector(targetId);
            scrollToElement(targetElement, offset || 80);

            if (navUlEl) {
                navUlEl.classList.remove('active');
            }
        });
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { scrollToElement, initSmoothScroll };
}
