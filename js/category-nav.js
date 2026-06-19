/**
 * Shared category navigation behavior.
 * Handles smooth scrolling for category buttons and
 * highlights the active category button on scroll.
 */

(function () {
    function initCategoryNav() {
        const categoryButtons = document.querySelectorAll('.category-btn');
        if (!categoryButtons.length) return;

        categoryButtons.forEach(button => {
            button.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });

        window.addEventListener('scroll', function () {
            const sections = document.querySelectorAll('.category-section');
            let currentSection = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= (sectionTop - 150)) {
                    currentSection = section.getAttribute('id');
                }
            });

            categoryButtons.forEach(button => {
                button.classList.remove('active');
                if (button.getAttribute('href') === `#${currentSection}`) {
                    button.classList.add('active');
                }
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCategoryNav);
    } else {
        initCategoryNav();
    }
})();
