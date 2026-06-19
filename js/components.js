/**
 * Shared UI components for The Hifi Guy website.
 * Renders the header, footer, and floating WhatsApp button
 * so they are maintained in one place.
 */

const HifiComponents = (() => {
    const WHATSAPP_NUMBER = '27836781607';
    const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

    function getBasePath() {
        const path = window.location.pathname;
        if (path.includes('/pages/')) {
            return '../';
        }
        return '';
    }

    function renderHeader(options = {}) {
        const base = getBasePath();
        const activeLink = options.activeLink || '';

        const navItems = [
            { href: `${base}index.html`, label: 'Home', id: 'home' },
            { href: `${base}pages/all_products.html`, label: 'Products', id: 'products' },
            { href: `${base}index.html#about`, label: 'About', id: 'about' },
            { href: `${base}index.html#contact`, label: 'Contact', id: 'contact' }
        ];

        if (options.extraNavItems) {
            options.extraNavItems.forEach(item => {
                const insertIndex = item.insertAfter
                    ? navItems.findIndex(n => n.id === item.insertAfter) + 1
                    : navItems.length;
                navItems.splice(insertIndex, 0, item);
            });
        }

        const navHtml = navItems.map(item => {
            const activeClass = item.id === activeLink ? ' class="active"' : '';
            return `<li><a href="${item.href}"${activeClass}>${item.label}</a></li>`;
        }).join('\n                    ');

        const headerEl = document.querySelector('[data-component="header"]');
        if (!headerEl) return;

        headerEl.outerHTML = `<header>
        <div class="container header-container">
            <a href="${base}index.html" class="logo">The <span>Hifi</span> Guy</a>
            <nav>
                <div class="mobile-menu">
                    <i class="fas fa-bars"></i>
                </div>
                <ul>
                    ${navHtml}
                </ul>
            </nav>
        </div>
    </header>`;
    }

    function renderFooter(options = {}) {
        const base = getBasePath();
        const categoryLinks = options.categoryLinks || [
            { href: `${base}pages/speakers.html`, label: 'Speakers' },
            { href: `${base}pages/all_products.html#headphones`, label: 'Headphones' },
            { href: `${base}pages/all_products.html#turntables`, label: 'Turntables' },
            { href: `${base}pages/amps.html`, label: 'Amplifiers' }
        ];

        const categoryHtml = categoryLinks.map(item =>
            `<li><a href="${item.href}">${item.label}</a></li>`
        ).join('\n                        ');

        const footerEl = document.querySelector('[data-component="footer"]');
        if (!footerEl) return;

        footerEl.outerHTML = `<footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-column">
                    <h3>The Hifi Guy</h3>
                    <p>Your trusted source for premium audio equipment and expert advice on all things high-fidelity.</p>
                </div>
                
                <div class="footer-column">
                    <h3>Product Categories</h3>
                    <ul class="footer-links">
                        ${categoryHtml}
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Quick Links</h3>
                    <ul class="footer-links">
                        <li><a href="${base}index.html">Home</a></li>
                        <li><a href="${base}pages/all_products.html">Products</a></li>
                        <li><a href="${base}index.html#about">About</a></li>
                        <li><a href="${base}index.html#contact">Contact</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="copyright">
                <p>&copy; ${new Date().getFullYear()} The Hifi Guy. All rights reserved.</p>
            </div>
        </div>
    </footer>`;
    }

    function renderWhatsAppButton(options = {}) {
        const message = options.message || 'Hi The Hifi Guy! I have a question about your products.';
        const encodedMessage = encodeURIComponent(message);

        const waEl = document.querySelector('[data-component="whatsapp-float"]');
        if (!waEl) return;

        waEl.outerHTML = `<a href="${WHATSAPP_BASE_URL}?text=${encodedMessage}" class="floating-whatsapp" target="_blank">
        <i class="fab fa-whatsapp"></i>
    </a>`;
    }

    function buildWhatsAppLink(message) {
        return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
    }

    return {
        renderHeader,
        renderFooter,
        renderWhatsAppButton,
        buildWhatsAppLink,
        WHATSAPP_NUMBER
    };
})();
