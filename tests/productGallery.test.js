/**
 * @jest-environment jsdom
 */
const { initProductGallery, getProductIdFromURL } = require('../js/modules/productGallery');

beforeEach(() => {
    document.body.innerHTML = '';
});

function buildGalleryDOM() {
    document.body.innerHTML = `
        <img id="mainImage" src="main.jpg" alt="Main Image">
        <div class="product-thumbnails">
            <img src="thumb1.jpg" class="product-thumbnail active" alt="Thumb 1">
            <img src="thumb2.jpg" class="product-thumbnail" alt="Thumb 2">
            <img src="thumb3.jpg" class="product-thumbnail" alt="Thumb 3">
        </div>
    `;
    return {
        mainImage: document.getElementById('mainImage'),
        thumbnails: document.querySelectorAll('.product-thumbnail'),
    };
}

describe('initProductGallery', () => {
    test('clicking a thumbnail updates main image src', () => {
        const { mainImage, thumbnails } = buildGalleryDOM();
        initProductGallery(mainImage, thumbnails);

        thumbnails[1].click();
        expect(mainImage.src).toContain('thumb2.jpg');
    });

    test('clicking a thumbnail marks it as active', () => {
        const { mainImage, thumbnails } = buildGalleryDOM();
        initProductGallery(mainImage, thumbnails);

        thumbnails[1].click();
        expect(thumbnails[1].classList.contains('active')).toBe(true);
    });

    test('clicking a thumbnail removes active from other thumbnails', () => {
        const { mainImage, thumbnails } = buildGalleryDOM();
        initProductGallery(mainImage, thumbnails);

        expect(thumbnails[0].classList.contains('active')).toBe(true);

        thumbnails[2].click();
        expect(thumbnails[0].classList.contains('active')).toBe(false);
        expect(thumbnails[1].classList.contains('active')).toBe(false);
        expect(thumbnails[2].classList.contains('active')).toBe(true);
    });

    test('clicking the already-active thumbnail keeps it active', () => {
        const { mainImage, thumbnails } = buildGalleryDOM();
        initProductGallery(mainImage, thumbnails);

        thumbnails[0].click();
        expect(thumbnails[0].classList.contains('active')).toBe(true);
        expect(mainImage.src).toContain('thumb1.jpg');
    });

    test('clicking multiple thumbnails in sequence updates correctly', () => {
        const { mainImage, thumbnails } = buildGalleryDOM();
        initProductGallery(mainImage, thumbnails);

        thumbnails[1].click();
        expect(mainImage.src).toContain('thumb2.jpg');

        thumbnails[2].click();
        expect(mainImage.src).toContain('thumb3.jpg');
        expect(thumbnails[2].classList.contains('active')).toBe(true);
        expect(thumbnails[1].classList.contains('active')).toBe(false);

        thumbnails[0].click();
        expect(mainImage.src).toContain('thumb1.jpg');
        expect(thumbnails[0].classList.contains('active')).toBe(true);
    });

    test('does nothing when mainImageEl is null', () => {
        const { thumbnails } = buildGalleryDOM();
        expect(() => initProductGallery(null, thumbnails)).not.toThrow();
    });

    test('does nothing when thumbnails is null', () => {
        const { mainImage } = buildGalleryDOM();
        expect(() => initProductGallery(mainImage, null)).not.toThrow();
    });
});

describe('getProductIdFromURL', () => {
    test('extracts product id from search string', () => {
        expect(getProductIdFromURL('?product=reference-bookshelf')).toBe('reference-bookshelf');
    });

    test('returns null when product param is missing', () => {
        expect(getProductIdFromURL('?other=value')).toBeNull();
    });

    test('returns null for empty search string', () => {
        expect(getProductIdFromURL('')).toBeNull();
    });

    test('handles multiple params', () => {
        expect(getProductIdFromURL('?category=speakers&product=tower-floor')).toBe('tower-floor');
    });

    test('handles encoded characters', () => {
        expect(getProductIdFromURL('?product=hi%20fi%20amp')).toBe('hi fi amp');
    });
});
