/**
 * @jest-environment jsdom
 */
const { scrollToElement, initSmoothScroll } = require('../js/modules/smoothScroll');

beforeEach(() => {
    document.body.innerHTML = '';
    window.scrollTo = jest.fn();
});

describe('scrollToElement', () => {
    test('calls window.scrollTo with correct offset', () => {
        const el = document.createElement('div');
        Object.defineProperty(el, 'offsetTop', { value: 500 });
        scrollToElement(el, 80);

        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 420,
            behavior: 'smooth',
        });
    });

    test('uses default offset of 80 when not provided', () => {
        const el = document.createElement('div');
        Object.defineProperty(el, 'offsetTop', { value: 300 });
        scrollToElement(el);

        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 220,
            behavior: 'smooth',
        });
    });

    test('does nothing when targetElement is null', () => {
        expect(() => scrollToElement(null, 80)).not.toThrow();
        expect(window.scrollTo).not.toHaveBeenCalled();
    });

    test('falls back to default offset when zero is passed (falsy)', () => {
        const el = document.createElement('div');
        Object.defineProperty(el, 'offsetTop', { value: 200 });
        scrollToElement(el, 0);

        // 0 is falsy so the || fallback yields 80
        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 120,
            behavior: 'smooth',
        });
    });
});

describe('initSmoothScroll', () => {
    function buildDOM() {
        document.body.innerHTML = `
            <nav>
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#products">Products</a></li>
                    <li><a href="#">Empty</a></li>
                </ul>
            </nav>
            <section id="home" style="height:500px">Home</section>
            <section id="products" style="height:500px">Products</section>
        `;
        // Set offsetTop for sections
        const home = document.querySelector('#home');
        const products = document.querySelector('#products');
        Object.defineProperty(home, 'offsetTop', { value: 100, configurable: true });
        Object.defineProperty(products, 'offsetTop', { value: 600, configurable: true });

        return {
            anchors: document.querySelectorAll('nav a[href^="#"]'),
            navUl: document.querySelector('nav ul'),
        };
    }

    test('scrolls to target section on anchor click', () => {
        const { anchors, navUl } = buildDOM();
        initSmoothScroll(anchors, navUl);

        const homeLink = document.querySelector('a[href="#home"]');
        homeLink.click();

        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 20,
            behavior: 'smooth',
        });
    });

    test('scrolls to products section on click', () => {
        const { anchors, navUl } = buildDOM();
        initSmoothScroll(anchors, navUl);

        const productsLink = document.querySelector('a[href="#products"]');
        productsLink.click();

        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 520,
            behavior: 'smooth',
        });
    });

    test('closes mobile menu after clicking a link', () => {
        const { anchors, navUl } = buildDOM();
        initSmoothScroll(anchors, navUl);

        navUl.classList.add('active');
        document.querySelector('a[href="#home"]').click();
        expect(navUl.classList.contains('active')).toBe(false);
    });

    test('does not scroll when href is just "#"', () => {
        const { anchors, navUl } = buildDOM();
        initSmoothScroll(anchors, navUl);

        document.querySelector('a[href="#"]').click();
        expect(window.scrollTo).not.toHaveBeenCalled();
    });

    test('does nothing when anchors is null', () => {
        expect(() => initSmoothScroll(null, null)).not.toThrow();
    });

    test('works without navUl (no menu to close)', () => {
        const { anchors } = buildDOM();
        initSmoothScroll(anchors, null);

        document.querySelector('a[href="#home"]').click();
        expect(window.scrollTo).toHaveBeenCalled();
    });

    test('uses custom offset', () => {
        const { anchors, navUl } = buildDOM();
        initSmoothScroll(anchors, navUl, 100);

        document.querySelector('a[href="#home"]').click();
        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 0,
            behavior: 'smooth',
        });
    });
});
