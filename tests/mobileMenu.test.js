/**
 * @jest-environment jsdom
 */
const { initMobileMenuToggle, initCloseMenuOnOutsideClick } = require('../js/modules/mobileMenu');

function buildDOM() {
    document.body.innerHTML = `
        <header>
            <nav>
                <div class="mobile-menu"><i class="fas fa-bars"></i></div>
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#products">Products</a></li>
                </ul>
            </nav>
        </header>
        <section id="content">Main content</section>
    `;
    return {
        mobileMenu: document.querySelector('.mobile-menu'),
        navUl: document.querySelector('nav ul'),
        nav: document.querySelector('nav'),
    };
}

describe('initMobileMenuToggle', () => {
    beforeEach(() => { document.body.innerHTML = ''; });

    test('toggles "active" class on nav ul when mobile menu is clicked', () => {
        const { mobileMenu, navUl } = buildDOM();
        initMobileMenuToggle(mobileMenu, navUl);

        mobileMenu.click();
        expect(navUl.classList.contains('active')).toBe(true);

        mobileMenu.click();
        expect(navUl.classList.contains('active')).toBe(false);
    });

    test('does nothing when mobileMenuEl is null', () => {
        const { navUl } = buildDOM();
        expect(() => initMobileMenuToggle(null, navUl)).not.toThrow();
    });

    test('does nothing when navUlEl is null', () => {
        const { mobileMenu } = buildDOM();
        expect(() => initMobileMenuToggle(mobileMenu, null)).not.toThrow();
    });

    test('adds active on first click and removes on second', () => {
        const { mobileMenu, navUl } = buildDOM();
        initMobileMenuToggle(mobileMenu, navUl);

        expect(navUl.classList.contains('active')).toBe(false);
        mobileMenu.click();
        expect(navUl.classList.contains('active')).toBe(true);
        mobileMenu.click();
        expect(navUl.classList.contains('active')).toBe(false);
        mobileMenu.click();
        expect(navUl.classList.contains('active')).toBe(true);
    });
});

describe('initCloseMenuOnOutsideClick', () => {
    beforeEach(() => { document.body.innerHTML = ''; });

    test('removes "active" when clicking outside nav', () => {
        const { nav, mobileMenu, navUl } = buildDOM();
        initCloseMenuOnOutsideClick(nav, mobileMenu, navUl);

        navUl.classList.add('active');
        expect(navUl.classList.contains('active')).toBe(true);

        document.querySelector('#content').click();
        expect(navUl.classList.contains('active')).toBe(false);
    });

    test('keeps "active" when clicking inside nav', () => {
        const { nav, mobileMenu, navUl } = buildDOM();
        initCloseMenuOnOutsideClick(nav, mobileMenu, navUl);

        navUl.classList.add('active');
        nav.querySelector('a').click();
        expect(navUl.classList.contains('active')).toBe(true);
    });

    test('keeps "active" when clicking mobile menu button', () => {
        const { nav, mobileMenu, navUl } = buildDOM();
        initCloseMenuOnOutsideClick(nav, mobileMenu, navUl);

        navUl.classList.add('active');
        mobileMenu.click();
        expect(navUl.classList.contains('active')).toBe(true);
    });

    test('does nothing when all args are null', () => {
        expect(() => initCloseMenuOnOutsideClick(null, null, null)).not.toThrow();
    });

    test('no-op when navUl has no active class and click outside', () => {
        const { nav, mobileMenu, navUl } = buildDOM();
        initCloseMenuOnOutsideClick(nav, mobileMenu, navUl);

        expect(navUl.classList.contains('active')).toBe(false);
        document.querySelector('#content').click();
        expect(navUl.classList.contains('active')).toBe(false);
    });
});
