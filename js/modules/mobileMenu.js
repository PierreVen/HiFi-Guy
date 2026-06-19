/**
 * Mobile menu toggle and outside-click-to-close behaviour.
 */

function initMobileMenuToggle(mobileMenuEl, navUlEl) {
    if (!mobileMenuEl || !navUlEl) return;
    mobileMenuEl.addEventListener('click', function () {
        navUlEl.classList.toggle('active');
    });
}

function initCloseMenuOnOutsideClick(navEl, mobileMenuEl, navUlEl) {
    if (!navEl || !mobileMenuEl || !navUlEl) return;
    document.addEventListener('click', function (event) {
        if (!navEl.contains(event.target) && !mobileMenuEl.contains(event.target)) {
            navUlEl.classList.remove('active');
        }
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initMobileMenuToggle, initCloseMenuOnOutsideClick };
}
