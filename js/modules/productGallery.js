/**
 * Product detail page gallery — thumbnail click swaps the main image.
 */

function initProductGallery(mainImageEl, thumbnails) {
    if (!mainImageEl || !thumbnails) return;

    thumbnails.forEach(function (thumb) {
        thumb.addEventListener('click', function () {
            mainImageEl.src = this.src;

            thumbnails.forEach(function (t) {
                t.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
}

function getProductIdFromURL(searchString) {
    var params = new URLSearchParams(searchString || window.location.search);
    return params.get('product');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initProductGallery, getProductIdFromURL };
}
