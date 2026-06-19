/**
 * @jest-environment jsdom
 */
const { updateActiveNavLink, initActiveNavOnScroll, injectActiveNavStyle } = require('../js/modules/activeNav');

beforeEach(() => {
    document.body.innerHTML = '';
});

function makeSection(id, offsetTop) {
    const section = document.createElement('section');
    section.id = id;
    Object.defineProperty(section, 'offsetTop', { value: offsetTop, configurable: true });
    Object.defineProperty(section, 'clientHeight', { value: 400, configurable: true });
    document.body.appendChild(section);
    return section;
}

function makeNavLink(href) {
    const a = document.createElement('a');
    a.setAttribute('href', href);
    document.body.appendChild(a);
    return a;
}

describe('updateActiveNavLink', () => {
    test('marks correct link as active when scrolled to section', () => {
        const homeSection = makeSection('home', 0);
        const productsSection = makeSection('products', 500);
        const homeLink = makeNavLink('#home');
        const productsLink = makeNavLink('#products');

        Object.defineProperty(window, 'pageYOffset', { value: 50, configurable: true });

        const current = updateActiveNavLink(
            [homeSection, productsSection],
            [homeLink, productsLink],
            100
        );

        expect(current).toBe('home');
        expect(homeLink.classList.contains('active')).toBe(true);
        expect(productsLink.classList.contains('active')).toBe(false);
    });

    test('marks products link as active when scrolled past products section', () => {
        const homeSection = makeSection('home', 0);
        const productsSection = makeSection('products', 500);
        const homeLink = makeNavLink('#home');
        const productsLink = makeNavLink('#products');

        Object.defineProperty(window, 'pageYOffset', { value: 450, configurable: true });

        const current = updateActiveNavLink(
            [homeSection, productsSection],
            [homeLink, productsLink],
            100
        );

        expect(current).toBe('products');
        expect(productsLink.classList.contains('active')).toBe(true);
    });

    test('removes active from all links when above all sections', () => {
        const homeSection = makeSection('home', 200);
        const homeLink = makeNavLink('#home');

        Object.defineProperty(window, 'pageYOffset', { value: 0, configurable: true });

        const current = updateActiveNavLink([homeSection], [homeLink], 100);

        expect(current).toBe('');
        expect(homeLink.classList.contains('active')).toBe(false);
    });

    test('uses default offset of 100 when not provided', () => {
        const section = makeSection('about', 150);
        const link = makeNavLink('#about');

        Object.defineProperty(window, 'pageYOffset', { value: 60, configurable: true });

        const current = updateActiveNavLink([section], [link]);

        expect(current).toBe('about');
        expect(link.classList.contains('active')).toBe(true);
    });

    test('handles empty sections and links arrays', () => {
        const result = updateActiveNavLink([], []);
        expect(result).toBe('');
    });

    test('removes previously active class when section changes', () => {
        const homeSection = makeSection('home', 0);
        const productsSection = makeSection('products', 500);
        const homeLink = makeNavLink('#home');
        const productsLink = makeNavLink('#products');

        homeLink.classList.add('active');

        Object.defineProperty(window, 'pageYOffset', { value: 450, configurable: true });

        updateActiveNavLink(
            [homeSection, productsSection],
            [homeLink, productsLink],
            100
        );

        expect(homeLink.classList.contains('active')).toBe(false);
        expect(productsLink.classList.contains('active')).toBe(true);
    });
});

describe('initActiveNavOnScroll', () => {
    test('registers scroll listener that calls updateActiveNavLink', () => {
        const section = makeSection('home', 0);
        const link = makeNavLink('#home');

        Object.defineProperty(window, 'pageYOffset', { value: 50, configurable: true });

        initActiveNavOnScroll('section[id]', 'a[href^="#"]', 100);
        window.dispatchEvent(new Event('scroll'));

        expect(link.classList.contains('active')).toBe(true);
    });
});

describe('injectActiveNavStyle', () => {
    test('appends a style element to document head', () => {
        const initialCount = document.head.querySelectorAll('style').length;
        const style = injectActiveNavStyle();

        expect(document.head.querySelectorAll('style').length).toBe(initialCount + 1);
        expect(style.textContent).toContain('nav a.active');
        expect(style.textContent).toContain('var(--secondary)');
    });

    test('returns the created style element', () => {
        const style = injectActiveNavStyle();
        expect(style).toBeInstanceOf(HTMLStyleElement);
    });
});
