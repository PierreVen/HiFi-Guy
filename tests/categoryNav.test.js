/**
 * @jest-environment jsdom
 */
const { initCategoryButtonScroll, updateActiveCategoryButton, initActiveCategoryOnScroll } = require('../js/modules/categoryNav');

beforeEach(() => {
    document.body.innerHTML = '';
    window.scrollTo = jest.fn();
});

function buildCategoryDOM() {
    document.body.innerHTML = `
        <div class="category-buttons">
            <a href="#speakers" class="category-btn">Speakers</a>
            <a href="#headphones" class="category-btn">Headphones</a>
            <a href="#turntables" class="category-btn">Turntables</a>
        </div>
        <section class="category-section" id="speakers"></section>
        <section class="category-section" id="headphones"></section>
        <section class="category-section" id="turntables"></section>
    `;

    const sections = document.querySelectorAll('.category-section');
    sections[0] && Object.defineProperty(sections[0], 'offsetTop', { value: 200, configurable: true });
    sections[1] && Object.defineProperty(sections[1], 'offsetTop', { value: 700, configurable: true });
    sections[2] && Object.defineProperty(sections[2], 'offsetTop', { value: 1200, configurable: true });

    return {
        buttons: document.querySelectorAll('.category-btn'),
        sections,
    };
}

describe('initCategoryButtonScroll', () => {
    test('scrolls to target section on button click', () => {
        const { buttons } = buildCategoryDOM();
        initCategoryButtonScroll(buttons, 100);

        buttons[0].click();
        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 100,
            behavior: 'smooth',
        });
    });

    test('scrolls to headphones section', () => {
        const { buttons } = buildCategoryDOM();
        initCategoryButtonScroll(buttons, 100);

        buttons[1].click();
        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 600,
            behavior: 'smooth',
        });
    });

    test('uses default offset of 100 when not provided', () => {
        const { buttons } = buildCategoryDOM();
        initCategoryButtonScroll(buttons);

        buttons[0].click();
        expect(window.scrollTo).toHaveBeenCalledWith({
            top: 100,
            behavior: 'smooth',
        });
    });

    test('does nothing when buttons is null', () => {
        expect(() => initCategoryButtonScroll(null)).not.toThrow();
    });

    test('handles button with non-existent target gracefully', () => {
        document.body.innerHTML = `
            <a href="#nonexistent" class="category-btn">Missing</a>
        `;
        const buttons = document.querySelectorAll('.category-btn');
        initCategoryButtonScroll(buttons, 100);

        buttons[0].click();
        expect(window.scrollTo).not.toHaveBeenCalled();
    });
});

describe('updateActiveCategoryButton', () => {
    test('marks speakers button active when scrolled into speakers section', () => {
        const { buttons, sections } = buildCategoryDOM();
        Object.defineProperty(window, 'pageYOffset', { value: 100, configurable: true });

        const current = updateActiveCategoryButton(sections, buttons, 150);

        expect(current).toBe('speakers');
        expect(buttons[0].classList.contains('active')).toBe(true);
        expect(buttons[1].classList.contains('active')).toBe(false);
    });

    test('marks headphones button active when scrolled into headphones section', () => {
        const { buttons, sections } = buildCategoryDOM();
        Object.defineProperty(window, 'pageYOffset', { value: 600, configurable: true });

        const current = updateActiveCategoryButton(sections, buttons, 150);

        expect(current).toBe('headphones');
        expect(buttons[1].classList.contains('active')).toBe(true);
    });

    test('marks turntables button active when scrolled far down', () => {
        const { buttons, sections } = buildCategoryDOM();
        Object.defineProperty(window, 'pageYOffset', { value: 1100, configurable: true });

        const current = updateActiveCategoryButton(sections, buttons, 150);

        expect(current).toBe('turntables');
        expect(buttons[2].classList.contains('active')).toBe(true);
    });

    test('no button is active when above all sections', () => {
        const { buttons, sections } = buildCategoryDOM();
        Object.defineProperty(window, 'pageYOffset', { value: 0, configurable: true });

        const current = updateActiveCategoryButton(sections, buttons, 150);

        expect(current).toBe('');
        buttons.forEach(btn => {
            expect(btn.classList.contains('active')).toBe(false);
        });
    });

    test('removes previously active class', () => {
        const { buttons, sections } = buildCategoryDOM();
        buttons[0].classList.add('active');
        Object.defineProperty(window, 'pageYOffset', { value: 600, configurable: true });

        updateActiveCategoryButton(sections, buttons, 150);

        expect(buttons[0].classList.contains('active')).toBe(false);
        expect(buttons[1].classList.contains('active')).toBe(true);
    });

    test('uses default offset of 150 when not provided', () => {
        const { buttons, sections } = buildCategoryDOM();
        Object.defineProperty(window, 'pageYOffset', { value: 55, configurable: true });

        const current = updateActiveCategoryButton(sections, buttons);
        expect(current).toBe('speakers');
    });

    test('handles empty arrays', () => {
        const result = updateActiveCategoryButton([], []);
        expect(result).toBe('');
    });
});

describe('initActiveCategoryOnScroll', () => {
    test('registers scroll listener that updates active category button', () => {
        buildCategoryDOM();
        Object.defineProperty(window, 'pageYOffset', { value: 100, configurable: true });

        initActiveCategoryOnScroll('.category-section', '.category-btn', 150);
        window.dispatchEvent(new Event('scroll'));

        const buttons = document.querySelectorAll('.category-btn');
        expect(buttons[0].classList.contains('active')).toBe(true);
    });
});
