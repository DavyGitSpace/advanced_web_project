# ☕🍵 Efrei Coffee Shop

A responsive front-end website built with **HTML, CSS, JavaScript, Vue.js 3 and Bootstrap 5**.

Efrei Coffee Shop is a (made-up) coffee and matcha shop in Toronto. It sells:
- **Coffee**: Ethiopia, Colombia, an espresso blend and a decaf, in 250 g and 1 kg bags
- **Matcha**: ceremonial and latte grade, plus a matcha bowl and a bamboo whisk
- **Drinks** to order at the counter: matcha latte, caffe latte, espresso, cappuccino, americano, cold brew
- **Brewing gear**: scale, cone dripper, paper filters, gooseneck kettle, hand grinder

## 📁 Folder structure

```
efrei-coffee-shop/
├── index.html                  → the shop page (HTML template + mounting the app)
├── about.html                  → the About page (our story, the team, the professor)
├── css/
│   └── styles.css              → our design on top of Bootstrap (colors, fonts, custom classes)
├── js/
│   ├── main.js                 → the ROOT Vue app of index.html (data, methods, computed)
│   ├── about.js                → the Vue app of about.html
│   └── components/
│       ├── ProductCard.js      → <product-card>  one per product
│       ├── CartPanel.js        → <cart-panel>    the shopping cart
│       ├── ReviewList.js       → <review-list>   the list of reviews
│       └── ReviewForm.js       → <review-form>   the review form (v-model)
└── img/
    ├── hero-matcha.jpg, hero-coffee.jpg, about-shop.jpg
    └── products/               → one photo per product variant (size or color)
```

## ✅ Vue Mastery lessons covered (all 11)

Based on the [Vue Mastery crash course](https://www.youtube.com/watch?v=s9URD3PefTk). Every lesson is marked in the code with a comment like `LESSON 4 - ...`.

| # | Lesson | Where in our project |
|---|--------|----------------------|
| 1 | Intro to Vue 3 | Vue 3 loaded from the CDN at the bottom of `index.html` and `about.html` |
| 2 | Creating the Vue App | `Vue.createApp({...})` in `main.js` and `about.js`, `app.mount('#app')`, `{{ shopName }}`, `{{ tagline }}`, the price `{{ '$' + price.toFixed(2) }}` |
| 3 | Attribute Binding | `:src` and `:alt` (hero photos, product photos, About photo, Google Maps `<iframe>`), `:href` (Instagram, GitHub links) |
| 4 | Conditional Rendering | Stock status with `v-if` / `v-else-if` / `v-else`, club member message, empty cart, coordinator line, product details with `v-show`, cart background with `v-show` |
| 5 | List Rendering | `v-for` on the nav links, categories, products, variants, features, brew guides (nested), cart items, reviews, the 5 stars of each review (`v-for="n in 5"`), opening hours, team members |
| 6 | Event Handling | `@click` (categories, "Shop matcha" / "Shop coffee", add to cart, menu, cart, details), `@mouseover` (hover a variant to change the photo), `@submit.prevent` |
| 7 | Class & Style Binding | `:class` (selected tab, gray photo when out of stock, disabled button, selected variant, `show` for the menu and the cart, green/red review text, yellow or gray stars), `:style` (color dots, team squares) |
| 8 | Computed Properties | `filteredProducts`, `currentYear` (root), `title`, `variant`, `image`, `price`, `quantity`, `inStock`, `shipping` with a special case for drinks (product card), `total` (cart), `teamCount` (About) |
| 9 | Components & Props | 4 components registered with `app.component()`; props `product`, `premium`, `items`, `reviews`, `products` |
| 10 | Communicating Events | `$emit('add-to-cart')`, `$emit('remove-from-cart')`, `$emit('close')`, `$emit('review-submitted')` |
| 11 | Forms & v-model | Review form (`v-model`, `v-model.number`, `<select>`, `<textarea>`, `@submit.prevent`), club member switch |

## 📱 Responsive design (Bootstrap 5)

The layout uses the **Bootstrap 5 grid** (`container`, `row`, `col-*`, `row-cols-*`) and components
(`navbar`, `offcanvas`, `badge`, `list-group`, `form-control`, `form-select`, `form-check`).
Only Bootstrap's **CSS** is used: the menu and the cart are opened and closed by **Vue**
(`@click` + `:class="{ show: ... }"`), so we don't need `bootstrap.js`.

| Screen | Shop page | About page (team) |
|--------|-----------|-------------------|
| Phone (< 576px) | Matcha and Coffee stacked, 1 product per row, hamburger menu | 2 members per row |
| Tablet `md` (≥ 768px) | Matcha and Coffee side by side, 2 products per row | 3 members per row |
| Laptop `lg` (≥ 992px) | 3 products per row, horizontal menu | 3 members per row |
| Desktop `xl` (≥ 1200px) | 4 products per row | 5 members on one row |

## 🎨 Design

- Fonts already installed on every computer (no download): **Arial Black** for the titles, **Helvetica / Arial** for the text
- Colors: coffee brown `#2a1b14`, matcha green `#7fa83a`, white, and a light gray `#f1f2ec`
- The top of the page is split in two: **Matcha** on the left, **Coffee** on the right. Each side opens the shop on its category.

## ✨ Features

- Shop by category (Everything / Coffee / Matcha / Drinks / Brewing gear)
- Hover or click a size or color (or hot / iced for drinks) to change the photo and price
- Stock status: "Available", "Only X left", "Out of stock" (gray photo and disabled button)
- Show / hide the details of each product
- Shopping cart: list of items, remove an item, total
- Club member switch: free shipping, passed to every product as a prop (drinks are picked up in the shop, so no shipping)
- Customer reviews with stars (`v-for="n in 5"` + `:class`) and a form
- **Visit us** section with a Google Maps map (Queen St W & Spadina Ave, Toronto) and the opening hours
- Brew guide (pour-over coffee, traditional matcha, iced matcha latte)
- **About page**: our story, the team and the professor

## 🛠️ Technologies

- HTML, CSS
- [Bootstrap 5](https://getbootstrap.com/) (CDN, CSS only)
- JavaScript (ES6)
- [Vue.js 3](https://vuejs.org/) (CDN, Options API)

## 👥 Team

| Name | Role |
|------|------|
| Davy Li | Front-end developer |
| Amira Belhabib | Front-end developer |
| Clement Duflot | Front-end developer |
| Damien Rodrigues | Front-end developer |
| Matthieu Scordia | Front-end developer |

**Professor:** Anmar Jarjees
