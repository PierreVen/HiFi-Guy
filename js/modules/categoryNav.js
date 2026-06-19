/**
 * Smooth scrolling and active-state management for category navigation
 * buttons (used on all_products and other pages).
 */

function initCategoryButtonScroll(buttons, offset) {
    if (!buttons) return;
    var scrollOffset = offset || 100;

    buttons.forEach(function (button) {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            var targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - scrollOffset,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function updateActiveCategoryButton(sections, categoryButtons, offset) {
    var currentSection = '';
    var scrollOffset = offset || 150;

    sections.forEach(function (section) {
        if (window.pageYOffset >= section.offsetTop - scrollOffset) {
            currentSection = section.getAttribute('id');
        }
    });

    categoryButtons.forEach(function (button) {
        button.classList.remove('active');
        if (button.getAttribute('href') === '#' + currentSection) {
            button.classList.add('active');
        }
    });

    return currentSection;
}

function initActiveCategoryOnScroll(sectionsSelector, buttonsSelector, offset) {
    window.addEventListener('scroll', function () {
        var sections = document.querySelectorAll(sectionsSelector || '.category-section');
        var categoryButtons = document.querySelectorAll(buttonsSelector || '.category-btn');
        updateActiveCategoryButton(sections, categoryButtons, offset);
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initCategoryButtonScroll, updateActiveCategoryButton, initActiveCategoryOnScroll };
}
