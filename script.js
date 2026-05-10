// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navOverlay = document.getElementById('nav-overlay');

function setMenuOpen(open) {
    if (!navMenu || !hamburger) return;
    navMenu.classList.toggle('active', open);
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (navOverlay) {
        navOverlay.classList.toggle('active', open);
        navOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    }
    document.body.classList.toggle('menu-open', open);
}

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        const willOpen = !navMenu.classList.contains('active');
        setMenuOpen(willOpen);
    });
}

if (navOverlay) {
    navOverlay.addEventListener('click', () => setMenuOpen(false));
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        setMenuOpen(false);
        closeSearch();
        closeQuickView();
    }
    const isCmdK = (e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey);
    if (isCmdK) {
        e.preventDefault();
        openSearch();
    }
    if (e.key === '/' && !searchModalEl && !isTypingTarget(e.target)) {
        e.preventDefault();
        openSearch();
    }
});

function isTypingTarget(el) {
    if (!el) return false;
    const tag = (el.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || el.isContentEditable;
}

// ===== Smooth Scroll (valid hash targets only; bare "#" scrolls to top) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href) return;

        if (href === '#') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        let target;
        try {
            target = document.querySelector(href);
        } catch {
            return;
        }
        if (!target) return;

        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    });
});

// ===== Active Navigation Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll(
    '.spotlight-card, .sofa-card, .category-card, .feature-card, .testimonial-card'
);

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 150;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('revealed');
        }
    });
};

const style = document.createElement('style');
style.textContent = `
    .spotlight-card, .sofa-card, .category-card, .feature-card, .testimonial-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .spotlight-card.revealed, .sofa-card.revealed, .category-card.revealed, .feature-card.revealed, .testimonial-card.revealed {
        opacity: 1;
        transform: translateY(0);
    }

    .spotlight-card:nth-child(1) { transition-delay: 0.1s; }
    .spotlight-card:nth-child(2) { transition-delay: 0.2s; }
    .spotlight-card:nth-child(3) { transition-delay: 0.3s; }
    .spotlight-card:nth-child(4) { transition-delay: 0.4s; }
    .spotlight-card:nth-child(5) { transition-delay: 0.5s; }

    .sofa-card:nth-child(1) { transition-delay: 0.05s; }
    .sofa-card:nth-child(2) { transition-delay: 0.1s; }
    .sofa-card:nth-child(3) { transition-delay: 0.15s; }
    .sofa-card:nth-child(4) { transition-delay: 0.2s; }
    .sofa-card:nth-child(5) { transition-delay: 0.25s; }

    .category-card:nth-child(1) { transition-delay: 0.1s; }
    .category-card:nth-child(2) { transition-delay: 0.15s; }
    .category-card:nth-child(3) { transition-delay: 0.2s; }
    .category-card:nth-child(4) { transition-delay: 0.25s; }
    .category-card:nth-child(5) { transition-delay: 0.3s; }
    .category-card:nth-child(6) { transition-delay: 0.35s; }

    .feature-card:nth-child(1) { transition-delay: 0.1s; }
    .feature-card:nth-child(2) { transition-delay: 0.2s; }
    .feature-card:nth-child(3) { transition-delay: 0.3s; }
    .feature-card:nth-child(4) { transition-delay: 0.4s; }

    .testimonial-card:nth-child(1) { transition-delay: 0.1s; }
    .testimonial-card:nth-child(2) { transition-delay: 0.2s; }
    .testimonial-card:nth-child(3) { transition-delay: 0.3s; }

    @media (prefers-reduced-motion: reduce) {
        .spotlight-card, .sofa-card, .category-card, .feature-card, .testimonial-card {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
        }
    }
`;
document.head.appendChild(style);

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== Contact Form =====
const contactForm = document.getElementById('contact-form');

function removeModal(root) {
    root.remove();
}

if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();

        const name = document.getElementById('name')?.value?.trim() || 'there';

        const backdrop = document.createElement('div');
        backdrop.className = 'form-modal-backdrop';
        backdrop.setAttribute('role', 'presentation');

        const modal = document.createElement('div');
        modal.className = 'form-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'form-modal-title');
        modal.innerHTML = `
            <div class="form-modal-icon" aria-hidden="true">✅</div>
            <h3 id="form-modal-title" class="form-modal-title">Thank you, ${escapeHtml(name)}!</h3>
            <p class="form-modal-text">We've received your message and will get back to you soon.</p>
            <button type="button" class="btn btn-primary form-modal-close">Close</button>
        `;

        const wrapper = document.createElement('div');
        wrapper.className = 'form-modal-root';
        wrapper.appendChild(backdrop);
        wrapper.appendChild(modal);
        document.body.appendChild(wrapper);

        const close = () => removeModal(wrapper);
        modal.querySelector('.form-modal-close')?.addEventListener('click', close);
        backdrop.addEventListener('click', close);

        contactForm.reset();
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== Quick View =====
let quickViewEl = null;
let quickViewPreviousFocus = null;

const CATEGORY_BY_TAG = {
    'Coffee Table': 'living-room.html',
    'Fabric Sofas': 'living-room.html',
    'Fabric Sofa': 'living-room.html',
    'L-Shape Sofa': 'living-room.html',
    'Dining Tables': 'dining-room.html',
    'Dresser': 'bedroom.html',
    'Beds': 'bedroom.html'
};

function attrEscape(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/'/g, '&#39;');
}

function openQuickView(card) {
    if (!card) return;

    closeQuickView();
    quickViewPreviousFocus = document.activeElement;

    const titleEl = card.querySelector('.card-title');
    const tagEl = card.querySelector('.card-tag');
    const descEl = card.querySelector('.card-desc');
    const imgEl = card.querySelector('.card-image img');

    const title = titleEl ? titleEl.textContent.trim() : 'Premium Piece';
    const tag = tagEl ? tagEl.textContent.trim() : '';
    const desc = descEl
        ? descEl.textContent.trim()
        : 'Handcrafted with premium materials — visit our Rewari showroom for full details, fabrics and finishes.';
    const imgSrc = imgEl ? imgEl.getAttribute('src') : '';
    const imgAlt = imgEl ? (imgEl.getAttribute('alt') || title) : title;
    const categoryUrl = CATEGORY_BY_TAG[tag] || '';

    quickViewEl = document.createElement('div');
    quickViewEl.className = 'quick-view-modal';
    quickViewEl.innerHTML = `
        <div class="quick-view-backdrop" data-quick-close></div>
        <div class="quick-view-dialog" role="dialog" aria-modal="true" aria-labelledby="quick-view-title">
            <button type="button" class="quick-view-close" aria-label="Close" data-quick-close>&times;</button>
            <div class="quick-view-image">
                ${imgSrc
                    ? `<img src="${attrEscape(imgSrc)}" alt="${attrEscape(imgAlt)}"
                            onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'product-placeholder',textContent:'🪑'}))">`
                    : `<div class="product-placeholder" aria-hidden="true">🪑</div>`}
            </div>
            <div class="quick-view-info">
                ${tag ? `<span class="card-tag">${escapeHtml(tag)}</span>` : ''}
                <h2 id="quick-view-title">${escapeHtml(title)}</h2>
                <p>${escapeHtml(desc)}</p>
                <ul class="quick-view-features">
                    <li><span aria-hidden="true">✓</span> Handcrafted with premium materials</li>
                    <li><span aria-hidden="true">✓</span> 5-year warranty included</li>
                    <li><span aria-hidden="true">✓</span> Custom finish &amp; size on request</li>
                    <li><span aria-hidden="true">✓</span> Free delivery on orders above ₹25,000</li>
                </ul>
                <div class="quick-view-cta">
                    <a href="#contact" class="btn btn-primary" data-quick-action="contact">Inquire now</a>
                    <a href="tel:+919355484950" class="btn btn-secondary">Call +91 93554 84950</a>
                    ${categoryUrl
                        ? `<a href="${attrEscape(categoryUrl)}" class="quick-view-link">See full collection →</a>`
                        : ''}
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(quickViewEl);
    document.body.classList.add('menu-open');

    quickViewEl.addEventListener('click', e => {
        if (e.target.closest('[data-quick-close]')) {
            closeQuickView();
            return;
        }
        const inquire = e.target.closest('[data-quick-action="contact"]');
        if (inquire) {
            e.preventDefault();
            const target = document.querySelector('#contact');
            closeQuickView();
            if (target) {
                const headerOffset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({ top, behavior: 'smooth' });
            } else {
                window.location.href = 'index.html#contact';
            }
        }
    });

    setTimeout(() => {
        const closeBtn = quickViewEl.querySelector('.quick-view-close');
        if (closeBtn) closeBtn.focus();
    }, 30);
}

function closeQuickView() {
    if (!quickViewEl) return;
    quickViewEl.remove();
    quickViewEl = null;
    document.body.classList.remove('menu-open');
    if (quickViewPreviousFocus && typeof quickViewPreviousFocus.focus === 'function') {
        quickViewPreviousFocus.focus();
    }
    quickViewPreviousFocus = null;
}

document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        e.stopPropagation();
        e.preventDefault();
        const card = btn.closest('.spotlight-card, .sofa-card');
        openQuickView(card);
    });
});

let slideKeyframesInjected = false;

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'toast-notification';
    notification.setAttribute('role', 'status');
    notification.textContent = message;

    if (!slideKeyframesInjected) {
        const animStyle = document.createElement('style');
        animStyle.textContent = `
            @keyframes toastSlideIn {
                from { opacity: 0; transform: translateX(100px); }
                to { opacity: 1; transform: translateX(0); }
            }
            @keyframes toastSlideOut {
                from { opacity: 1; transform: translateX(0); }
                to { opacity: 0; transform: translateX(100px); }
            }
        `;
        document.head.appendChild(animStyle);
        slideKeyframesInjected = true;
    }

    document.body.appendChild(notification);

    requestAnimationFrame(() => {
        notification.style.animation = 'toastSlideIn 0.4s ease forwards';
    });

    setTimeout(() => {
        notification.style.animation = 'toastSlideOut 0.4s ease forwards';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// ===== Search =====
const SEARCH_INDEX = [
    { title: 'Living Room', desc: 'Sofas, Coffee Tables, TV Units', tag: 'Category', icon: '🛋️', url: 'living-room.html' },
    { title: 'Bedroom', desc: 'Beds, Wardrobes, Nightstands', tag: 'Category', icon: '🛏️', url: 'bedroom.html' },
    { title: 'Dining Room', desc: 'Dining Tables, Chairs, Buffets', tag: 'Category', icon: '🍽️', url: 'dining-room.html' },
    { title: 'Home Office', desc: 'Desks, Chairs, Bookshelves', tag: 'Category', icon: '💼', url: 'home-office.html' },
    { title: 'Outdoor', desc: 'Patio Sets, Garden Furniture', tag: 'Category', icon: '🌿', url: 'outdoor.html' },
    { title: 'Decor', desc: 'Mirrors, Lamps, Art Pieces', tag: 'Category', icon: '🪞', url: 'decor.html' },

    { title: 'Royal Purple Velvet Sofa Set', desc: 'L-Shape velvet sofa with gold accents', tag: 'Living Room', icon: '🛋️', url: 'living-room.html' },
    { title: 'Blush Pink Corner Sofa Set', desc: 'Tufted velvet corner sofa with stools', tag: 'Living Room', icon: '🛋️', url: 'living-room.html' },
    { title: 'Emerald Green Luxe Sofa', desc: 'Velvet sofa with gold hardware', tag: 'Living Room', icon: '🛋️', url: 'living-room.html' },
    { title: 'Navy & Silver Premium Sofa', desc: 'Diamond-tufted dual-tone sofa', tag: 'Living Room', icon: '🛋️', url: 'living-room.html' },
    { title: 'Mocha Brown Dual-Tone Sofa', desc: 'Brown and white velvet sofa with poufs', tag: 'Living Room', icon: '🛋️', url: 'living-room.html' },
    { title: 'Milano Marble Coffee Table', desc: 'Italian marble centre piece', tag: 'Living Room', icon: '🪞', url: 'living-room.html' },
    { title: 'Venice L-Shape Fabric Sofa', desc: 'Stain-resistant family sofa', tag: 'Living Room', icon: '🛋️', url: 'living-room.html' },
    { title: 'Aurora Wall-Mount TV Unit', desc: 'Modular TV unit with cable management', tag: 'Living Room', icon: '📺', url: 'living-room.html' },

    { title: 'Luxe Tufted King Bed', desc: 'Hand-tufted king bed with hydraulic storage', tag: 'Bedroom', icon: '🛏️', url: 'bedroom.html' },
    { title: 'Heritage Wooden Dresser', desc: 'Solid sheesham dresser with mirror', tag: 'Bedroom', icon: '🪞', url: 'bedroom.html' },
    { title: 'Velvet Channel Queen Bed', desc: 'Tufted velvet headboard queen bed', tag: 'Bedroom', icon: '🛏️', url: 'bedroom.html' },
    { title: 'Sliding 4-Door Wardrobe', desc: 'Mirror-front sliding wardrobe', tag: 'Bedroom', icon: '🚪', url: 'bedroom.html' },
    { title: 'Ash & Brass Nightstand', desc: 'Side table with hidden charging tray', tag: 'Bedroom', icon: '🪴', url: 'bedroom.html' },
    { title: 'Bunk & Trundle Combo', desc: 'Kids bunk bed with trundle and study niche', tag: 'Bedroom', icon: '🛏️', url: 'bedroom.html' },

    { title: 'Royal Marble Dining Set', desc: '8-seater marble dining set', tag: 'Dining Room', icon: '🍽️', url: 'dining-room.html' },
    { title: 'Walnut Solid-Wood Set', desc: '6-seater solid walnut dining', tag: 'Dining Room', icon: '🍽️', url: 'dining-room.html' },
    { title: 'Compact Glass-Top Set', desc: '4-seater glass-top apartment dining', tag: 'Dining Room', icon: '🪑', url: 'dining-room.html' },
    { title: 'Crockery Buffet Cabinet', desc: 'Oak buffet with framed glass doors', tag: 'Dining Room', icon: '🥂', url: 'dining-room.html' },
    { title: 'Modern Farmhouse Bench Set', desc: 'Reclaimed-wood farmhouse table with bench', tag: 'Dining Room', icon: '🪑', url: 'dining-room.html' },
    { title: 'Extendable 6-to-10 Seater', desc: 'Butterfly-leaf extendable dining', tag: 'Dining Room', icon: '🍽️', url: 'dining-room.html' },

    { title: 'Walnut Executive Desk', desc: 'Solid walnut desk with cable management', tag: 'Home Office', icon: '💼', url: 'home-office.html' },
    { title: 'Pro Ergonomic Mesh Chair', desc: 'Adjustable lumbar mesh chair', tag: 'Home Office', icon: '🪑', url: 'home-office.html' },
    { title: 'Open-Frame Bookshelf', desc: 'Five-tier metal-frame shelving', tag: 'Home Office', icon: '📚', url: 'home-office.html' },
    { title: 'Compact Study Desk', desc: 'Wall-mountable foldable study desk', tag: 'Home Office', icon: '🖥️', url: 'home-office.html' },
    { title: 'Velvet Reading Chair', desc: 'Wing-back velvet lounge chair', tag: 'Home Office', icon: '🪑', url: 'home-office.html' },
    { title: 'Modular Filing Cabinet', desc: 'Stackable filing cabinet', tag: 'Home Office', icon: '🗄️', url: 'home-office.html' },

    { title: 'Rattan 4-Seater Patio Set', desc: 'UV-resistant rattan patio set', tag: 'Outdoor', icon: '🪴', url: 'outdoor.html' },
    { title: 'Poolside Sun Lounger', desc: 'Reclining aluminium lounger', tag: 'Outdoor', icon: '🌊', url: 'outdoor.html' },
    { title: 'Garden Dining 6-Seater', desc: 'Outdoor 6-seater dining set', tag: 'Outdoor', icon: '🌳', url: 'outdoor.html' },
    { title: 'Hanging Egg Swing', desc: 'Rattan egg swing with stand', tag: 'Outdoor', icon: '🪑', url: 'outdoor.html' },
    { title: 'Balcony Bistro Set', desc: 'Compact two-seater bistro set', tag: 'Outdoor', icon: '⛱️', url: 'outdoor.html' },
    { title: 'Fire-Pit Lounge Set', desc: 'Lounge centred around a fire-pit table', tag: 'Outdoor', icon: '🔥', url: 'outdoor.html' },

    { title: 'Arched Brass-Frame Mirror', desc: 'Tall arched mirror in brushed brass', tag: 'Decor', icon: '🪞', url: 'decor.html' },
    { title: 'Sculpted Tripod Floor Lamp', desc: 'Tripod floor lamp with linen shade', tag: 'Decor', icon: '🕯️', url: 'decor.html' },
    { title: 'Abstract Triptych Set', desc: 'Three-panel canvas wall art', tag: 'Decor', icon: '🖼️', url: 'decor.html' },
    { title: 'Ceramic Planter Trio', desc: 'Three matte ceramic planters', tag: 'Decor', icon: '🪴', url: 'decor.html' },
    { title: 'Cluster Glass Pendant', desc: 'Five-globe smoked-glass pendant', tag: 'Decor', icon: '💡', url: 'decor.html' },
    { title: 'Curated Cushion Set', desc: 'Five-piece cushion and throw set', tag: 'Decor', icon: '🛋️', url: 'decor.html' }
];

const searchBtn = document.querySelector('.search-btn');
let searchModalEl = null;
let searchPreviousFocus = null;

function openSearch() {
    if (searchModalEl) {
        const existing = searchModalEl.querySelector('.search-input');
        if (existing) existing.focus();
        return;
    }

    searchPreviousFocus = document.activeElement;

    searchModalEl = document.createElement('div');
    searchModalEl.className = 'search-modal';
    searchModalEl.innerHTML = `
        <div class="search-backdrop" data-search-close></div>
        <div class="search-dialog" role="dialog" aria-modal="true" aria-label="Search products and categories">
            <div class="search-header">
                <span class="search-icon" aria-hidden="true">🔎</span>
                <input type="search" class="search-input"
                    placeholder="Search sofas, beds, dining…"
                    autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" />
                <button type="button" class="search-close" aria-label="Close search" data-search-close>&times;</button>
            </div>
            <ul class="search-results" role="listbox" aria-label="Search results"></ul>
            <div class="search-empty" hidden>No matches. Try "sofa", "dining", or "bedroom".</div>
            <div class="search-footer">
                <span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span>
                <span><kbd>Enter</kbd> to open</span>
                <span><kbd>Esc</kbd> to close</span>
            </div>
        </div>
    `;
    document.body.appendChild(searchModalEl);
    document.body.classList.add('menu-open');

    const input = searchModalEl.querySelector('.search-input');
    const list = searchModalEl.querySelector('.search-results');
    const empty = searchModalEl.querySelector('.search-empty');
    let activeIndex = 0;
    let filtered = [];

    function render(query) {
        const q = (query || '').trim().toLowerCase();
        if (!q) {
            filtered = SEARCH_INDEX.filter(item => item.tag === 'Category');
        } else {
            filtered = SEARCH_INDEX.filter(item =>
                item.title.toLowerCase().includes(q) ||
                item.desc.toLowerCase().includes(q) ||
                item.tag.toLowerCase().includes(q)
            ).slice(0, 12);
        }

        if (filtered.length === 0) {
            list.hidden = true;
            list.innerHTML = '';
            empty.hidden = false;
            return;
        }

        list.hidden = false;
        empty.hidden = true;
        activeIndex = 0;
        list.innerHTML = filtered.map((item, i) => `
            <li class="search-result" role="option" data-url="${item.url}" data-index="${i}"
                aria-selected="${i === activeIndex ? 'true' : 'false'}">
                <span class="search-result-icon" aria-hidden="true">${item.icon}</span>
                <span class="search-result-text">
                    <span class="search-result-tag">${escapeHtml(item.tag)}</span>
                    <span class="search-result-title">${escapeHtml(item.title)}</span>
                    <span class="search-result-desc">${escapeHtml(item.desc)}</span>
                </span>
            </li>
        `).join('');
    }

    function setActive(idx) {
        if (filtered.length === 0) return;
        activeIndex = (idx + filtered.length) % filtered.length;
        const items = list.querySelectorAll('.search-result');
        items.forEach((el, i) => {
            const selected = i === activeIndex;
            el.setAttribute('aria-selected', selected ? 'true' : 'false');
            if (selected) el.scrollIntoView({ block: 'nearest' });
        });
    }

    function navigateTo(url) {
        if (url) window.location.href = url;
    }

    input.addEventListener('input', () => render(input.value));
    input.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive(activeIndex + 1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive(activeIndex - 1);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const target = filtered[activeIndex];
            if (target) navigateTo(target.url);
        }
    });

    list.addEventListener('click', e => {
        const item = e.target.closest('.search-result');
        if (item) navigateTo(item.dataset.url);
    });

    list.addEventListener('mousemove', e => {
        const item = e.target.closest('.search-result');
        if (!item) return;
        const idx = Number(item.dataset.index);
        if (!Number.isNaN(idx) && idx !== activeIndex) setActive(idx);
    });

    searchModalEl.addEventListener('click', e => {
        if (e.target.matches('[data-search-close]')) closeSearch();
    });

    render('');
    setTimeout(() => input.focus(), 30);
}

function closeSearch() {
    if (!searchModalEl) return;
    searchModalEl.remove();
    searchModalEl = null;
    document.body.classList.remove('menu-open');
    if (searchPreviousFocus && typeof searchPreviousFocus.focus === 'function') {
        searchPreviousFocus.focus();
    }
    searchPreviousFocus = null;
}

if (searchBtn) {
    searchBtn.addEventListener('click', openSearch);
}

// ===== Hero parallax (desktop only; respect reduced motion) =====
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function parallaxTick() {
    const heroImg = document.querySelector('.hero-img');
    if (!heroImg) return;
    if (motionQuery.matches || window.innerWidth < 768) {
        heroImg.style.transform = '';
        return;
    }
    const scrolled = window.pageYOffset;
    heroImg.style.transform = `translateY(${scrolled * 0.3}px)`;
}

window.addEventListener('scroll', parallaxTick, { passive: true });
window.addEventListener('resize', parallaxTick);
if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', parallaxTick);
} else if (motionQuery.addListener) {
    motionQuery.addListener(parallaxTick);
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    revealOnScroll();
    parallaxTick();
    document.body.classList.add('loaded');
});

