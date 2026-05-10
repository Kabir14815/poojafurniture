# Pooja Furniture

Premium furniture website for **Pooja Furniture, Rewari** — a static, mobile-first site built with HTML, CSS and vanilla JavaScript.

## Features

- Responsive landing page with hero, spotlight, sofa collection, categories, features, about, testimonials and contact sections
- Dedicated product pages: **Living Room, Bedroom, Dining Room, Home Office, Outdoor, Decor**
- Mobile drawer navigation with backdrop and scroll-lock
- Quick-find search dialog (`/` or `Ctrl/Cmd + K`) with live filtering across categories and ~38 products
- Quick View product modal pulled from each card's image, title, tag and description
- Click-to-call (`tel:`) and click-to-email (`mailto:`) on contact details
- Linked social profiles for Facebook and Instagram
- Accessible: focus-visible outlines, ARIA labels, ESC-to-close on every dialog, reduced-motion support

## Run locally

```bash
# from the project folder
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Project structure

```
poojafurniture-main/
├── index.html              # Home page
├── living-room.html        # Category page
├── bedroom.html            # Category page
├── dining-room.html        # Category page
├── home-office.html        # Category page
├── outdoor.html            # Category page
├── decor.html              # Category page
├── styles.css              # Shared styles
├── script.js               # Shared scripts (nav, search, quick view, contact form)
└── images/                 # Product imagery
```

## Contact

**Pooja Furniture**
KATH MANDI, NEAR SBI BANK
REWARI, Haryana

- Phone: +91 93554 84950, +91 92554 02952
- Email: info@poojafurniture.com
- [Facebook](https://www.facebook.com/share/1Cnhmheuvv/)
- [Instagram](https://www.instagram.com/poojafurniturerewari)
