/**
 * Highlights the navigation link that corresponds to the currently
 * visible section, and injects a small style rule for the active state.
 */

function updateActiveNavLink(sections, navLinks, offset) {
    var current = '';
    var scrollOffset = offset || 100;

    sections.forEach(function (section) {
        if (window.pageYOffset >= section.offsetTop - scrollOffset) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });

    return current;
}

function initActiveNavOnScroll(sectionsSelector, navLinksSelector, offset) {
    window.addEventListener('scroll', function () {
        var sections = document.querySelectorAll(sectionsSelector || 'section[id]');
        var navLinks = document.querySelectorAll(navLinksSelector || 'nav a[href^="#"]');
        updateActiveNavLink(sections, navLinks, offset);
    });
}

function injectActiveNavStyle() {
    var style = document.createElement('style');
    style.textContent = 'nav a.active { color: var(--secondary) !important; }';
    document.head.appendChild(style);
    return style;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { updateActiveNavLink, initActiveNavOnScroll, injectActiveNavStyle };
}
