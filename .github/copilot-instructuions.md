# Copilot Instructions – Maison Beurre Website

These instructions apply to **all code** generated for this repository.  
The website must follow the **functional requirements (FR001–FR006)** and the **exact visual design** from the PDF *“Maison Beurre Website”* (Slides 1–9). :contentReference[oaicite:0]{index=0} :contentReference[oaicite:1]{index=1}  

---

## 1. Tech Stack & Files

- Use **only**:
  - **HTML**
  - **CSS**
  - **JavaScript** (the FR file refers to “JAVA”; this means browser-side JavaScript). :contentReference[oaicite:2]{index=2}  
- Required file names:
  - `index.html` – main entry HTML file
  - At least **one additional HTML page** (for catalogue / checkout)
  - `style.css` – all styling
  - `javascript.js` – all JavaScript logic :contentReference[oaicite:3]{index=3}  
- The website must be:
  - **Animated**
  - **Interactive**
  - **Responsive**
  - All **navbar items** and **buttons** must have hover effects and actually navigate / trigger actions according to the FR. :contentReference[oaicite:4]{index=4}  

Do **not** introduce any backend (PHP, Node.js, etc.) or external JS/CSS frameworks.

---

## 2. Global Design Rules

Follow the **exact layout, composition, and general UI style** from the *Maison Beurre Website* PDF:

- **Slide 1 (PDF page 1)** = Home hero design for FR002:
  - Left: “THE WEST FRENCH ARTISAN” hero text and tagline.
  - Right: hero bread image.
  - Top-right navbar: `Home`, `Collections`, `Cart`. :contentReference[oaicite:5]{index=5}  

- **Slides 2–4 (PDF pages 2–4)** = Animated bestseller section for FR003:
  - Single product spotlight each slide (French Baguette, Artisan Sourdough, Butter Croissant).
  - Product text with weight, small “Signature Collection” indicators and “Order Now” button.
  - Each slide has a different background tone (brown, black, beige). :contentReference[oaicite:6]{index=6}  

- **Slide 5 (PDF page 5)** = Bestseller carousel for FR004:
  - Heading “OUR BESTSELLERS”.
  - Stacked card-style product carousel.
  - Dot indicators and a **“View More”** button below. :contentReference[oaicite:7]{index=7}  

- **Slide 6 (PDF page 6)** = Product catalogue layout for FR005:
  - Heading “Products”.
  - Category buttons at top (e.g., All, Bread, Cakes, Pastries).
  - Grid of product cards (image, name, description, price, button). :contentReference[oaicite:8]{index=8}  

- **Slides 7–9 (PDF pages 7–9)** = Checkout layouts for FR006:
  - Left: contact information + fulfilment method + payment method + notes.
  - Right: order summary card with items, quantity buttons, prices, totals. :contentReference[oaicite:9]{index=9}  

Visual rules:

- **Background color**:
  - Global background = **black**.
  - For the animated bestseller section (FR003) follow the background colors from Slides 2–4 (brown, black, beige gradients). :contentReference[oaicite:10]{index=10}  
- **Font**:
  - Use **“Bona Nova SC”** as the main font (headings and body), with a serif fallback.
- **Font color**:
  - Default text color = **white**.
  - Accent colors can follow the PDF (buttons, slides, etc.).
- **Images**:
  - Use bakery product images provided in the project; if more are needed, use dummy placeholder images. :contentReference[oaicite:11]{index=11}  

---

## 3. Navigation Flow (High-Level)

Implement this **user journey**:

1. User opens `index.html` → sees **only the registration form (FR001)**.
2. After successful registration:
   - Navigate to the **Home page hero** (FR002, Slide 1 layout).
3. Scrolling down from Home:
   - Shows the **Animated Bestseller Section** (FR003, Slides 2–4).
4. Below that, show the **Bestseller Carousel** (FR004, Slide 5).
   - Clicking any product image → go to **Checkout page (FR006)** with that item pre-filled.
   - Clicking **“View More”** → go to **Catalogue page (FR005, Slide 6)**.
   - If user does *not* press “View More”, do **not** reveal the catalogue section further down the page.
5. From **Catalogue page**:
   - User can filter products and **Add to Cart**.
   - When at least one item is in cart → user can open **Checkout page (FR006, Slides 7–9)**.
6. Checkout page:
   - User can switch between **fulfilment methods** and **payment methods** via buttons.
   - Each button shows its respective layout / details.

All navigation must be implemented with working links, scrolls, or JS-based view switches, not just visual mockups. :contentReference[oaicite:12]{index=12}  

---

## 4. Functional Requirements (FR001–FR006)

### FR001 – User Register Form

- On first load of the website, **do not show** the main menu, hero, or any other content.  
  Show **only the user registration form**. :contentReference[oaicite:13]{index=13}  
- The form must:
  - Validate required fields (e.g., name, email, password or other fields defined in this project).
  - Show clear inline error messages for invalid/empty inputs.
- Behavior:
  - If **input is valid**:
    - Simulate successful registration and navigate to the **Home hero page (FR002 / Slide 1)**.
  - If **input is invalid or empty**:
    - Stay on the registration screen; do not navigate anywhere.

Use a simple mechanism (e.g., an `isRegistered` flag in JS or localStorage) to represent whether the user has passed registration.

---

### FR002 – Main Home Page (Slide 1)

- This page must only appear **after** the user has successfully registered via FR001. :contentReference[oaicite:14]{index=14}  
- Visual layout must follow **Slide 1** exactly:
  - Left-side hero headline and subtext.
  - Right-side hero bread image matching the approximate position and scale.
  - Top-right navbar: `Home`, `Collections`, `Cart`.
- Scrolling down from this hero must reveal the **Animated Bestseller Section (FR003)**.

---

### FR003 – Animated Bestseller Section (Slides 2–4)

- This section appears directly **below the Home hero** when the user scrolls down. :contentReference[oaicite:15]{index=15}  
- It is **one section**, not three separate pages:
  - Use JavaScript to create a **slideshow/slider** that cycles through products:
    - French Baguette (Slide 2)
    - Artisan Sourdough (Slide 3)
    - Butter Croissant (Slide 4)
  - Each slide must:
    - Show product name, weight, price, short description.
    - Display the product image in the center.
    - Have its own background color consistent with the PDF.
    - Include the “Signature Collection” style indicators and “Order Now” button.
- The product should “hover/change” automatically over time (e.g., every 2–4 seconds).  
  Optionally allow manual navigation (e.g., small dot controls).

---

### FR004 – Bestseller Carousel (Slide 5)

- This section displays **only the bestseller carousel**, visually similar to Slide 5:  
  center-stacked card carousel under the heading **“OUR BESTSELLERS”** and **“View More”** button at the bottom. :contentReference[oaicite:16]{index=16}  
- Behavior:
  - The carousel must **auto-loop** through items.
  - Each card shows at least an image and product title.
- Interactions:
  - **Clicking on a carousel product image**:
    - Navigate to the **Checkout page (FR006)**.
    - The checkout must show that product in the order summary (name, price, image).
  - **Clicking “View More”**:
    - Navigate to the **Catalogue page (FR005)** with the layout of Slide 6.
- If the user **does not** click “View More”, do not allow further scrolling into the catalogue area:
  - Implement catalogue as a separate page, or
  - Dynamically load catalogue only after “View More” is clicked.

---

### FR005 – Product Catalogue (Slide 6)

- This page is shown **only when the user clicks “View More”** in FR004. :contentReference[oaicite:17]{index=17}  
- Visual layout must follow **Slide 6**:
  - Top: title “Products”.
  - Under it: category buttons:
    - `All`
    - `Bread`
    - `Cakes`
    - `Pastries`
  - Below: grid of product cards.
- Product catalogue requirements:
  - Must have **at least 5 different artisan bread menu items** in total.
  - Each category (`Bread`, `Cakes`, `Pastries`) should contain **5 menus** (can reuse items where appropriate but filtering must work logically). :contentReference[oaicite:18]{index=18}  
  - Each card shows:
    - Product image (can be dummy if not provided)
    - Product name
    - Short description
    - Price in **RM** (e.g., `RM 12.90`)
    - **“Add to Cart”** button
- Behavior:
  - Clicking a category button filters visible products to that category (or all).
  - Clicking “Add to Cart”:
    - Adds that item into a **cart data structure** in JavaScript.
    - Allows the user to proceed to the **Checkout page (FR006)** with those items.

---

### FR006 – Checkout Cart Page (Slides 7–9)

- The Checkout page is only reachable when:
  - User has **added items to cart** from the catalogue (FR005), or
  - User has **clicked a product image in the bestseller carousel** (FR004). :contentReference[oaicite:19]{index=19}  
- Visual layout must match **Slides 7–9**:
  - Left column:
    - Contact Information form (Full Name, Email, Phone Number, Voucher Code optional, etc.).
    - **Fulfilment Method** buttons:
      - `Delivery`
      - `Pickup (Walk-in)`
      - `Pre-order`
    - **Payment Method** buttons:
      - `Card / Debit`
      - `Bank Transfer`
      - `Cash on Delivery`
    - Order Notes textarea.
  - Right column:
    - Order Summary with product list:
      - Product name & image
      - Quantity stepper (+ / -)
      - Item price
      - Subtotal, Shipping/Fulfilment, Discount (if any), Total.
- Behavior:
  - **Fulfilment method buttons**:
    - Each button shows a different layout section (as captured in Slides 7–9).
    - Example:
      - `Delivery` → address fields (street, city, postcode).
      - `Pickup (Walk-in)` → pickup location and time.
      - `Pre-order` → date/time picker area.
  - **Payment method buttons**:
    - Each button displays its relevant information:
      - `Card / Debit` → basic card fields (front-end only).
      - `Bank Transfer` → show virtual account or bank name / account no.
      - `Cash on Delivery` → note explaining payment at delivery.
  - All buttons must be **clickable** and visually show the active state (CSS class change).

No real payment integration is required; this is a **front-end simulation**.

---

## 5. Interactivity & UX Guidelines

- All interactive elements (navbar links, buttons, cards) must:
  - Change visually on **hover** (e.g., background color, border, or scale).
  - Use `cursor: pointer` on hover.
- Keep animations smooth and not too fast:
  - Slideshow intervals around **2–4 seconds**.
- Use semantic HTML tags:
  - `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, etc.

---

## 6. Code Organization & Style

- HTML:
  - Maintain a clear structure matching the slide sections (Hero, Animated Bestseller, Carousel, Catalogue, Checkout).
- CSS (`style.css`):
  - Group styles logically (layout, typography, components, buttons, forms).
  - Make the site responsive with flexbox/grid and media queries.
- JavaScript (`javascript.js`):
  - Separate logic into functions:
    - Registration & validation (FR001)
    - Slideshow logic (FR003)
    - Carousel logic (FR004)
    - Catalogue filtering & cart management (FR005)
    - Checkout interactions (FR006)
  - Use descriptive function and variable names.

When generating or editing code, **adhere to these instructions over generic patterns**.

---

## 7. Things to Avoid

- Do **not**:
  - Add backend technologies or external JS/CSS frameworks.
  - Change the required file names (`index.html`, `style.css`, `javascript.js`).
  - Break the registration flow (Home page must not appear without completing FR001).
  - Ignore slide-based layouts described above.

The exact UI layout reference is in `design/Maison Beurre Website.pdf`.  
Follow the structure and composition of Slides 1–9.
