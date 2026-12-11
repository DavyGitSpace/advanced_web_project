# Efrei Coffee Shop

Front-end responsive website built with HTML, CSS, JavaScript, Vue 3 (CDN, Options API), and Bootstrap 5 CSS.

Efrei Coffee Shop is a fictional coffee and matcha shop in Toronto featuring coffee beans, matcha, counter drinks, and brewing gear, along with a shopping cart, brew guide, customer reviews, and an About page.

## How to run

No build step or dependencies to install (Vue 3 and Bootstrap 5 are loaded via CDN):

1. Clone the repository: `git clone <repository-url>`
2. Open `index.html` in a browser (or launch with VS Code Live Server).

## Project structure

- `index.html` - main shop page
- `about.html` - story, team, and professor page
- `css/styles.css` - custom styles and media queries on top of Bootstrap 5
- `js/main.js` - root Vue app for the shop
- `js/about.js` - Vue app for the About page
- `js/components/` - `ProductCard.js`, `CartPanel.js`, `ReviewList.js`, `ReviewForm.js`
- `img/` - hero, about, and product images

## Vue.js concepts covered

Covers Vue Mastery's Intro to Vue 3 lessons 1 to 9 (plus 10 and 11):

- App setup (`Vue.createApp`, `mount`), text interpolation `{{ }}`
- Attribute binding (`:src`, `:alt`, `:href`)
- Conditional rendering (`v-if`, `v-else-if`, `v-else`, `v-show`)
- List rendering (`v-for` with `:key`)
- Event handling (`@click`, `@mouseover`, `@submit.prevent`)
- Class and style binding (`:class`, `:style`)
- Computed properties (`filteredProducts`, `total`, `shipping`, `currentYear`, etc.)
- Components & props (`product-card`, `cart-panel`, `review-list`, `review-form`)
- Custom events (`$emit`) and two-way form bindings (`v-model`, `v-model.number`)

## Team

- Davy Li (Team Coordinator)
- Amira Belhabib
- Clement Duflot
- Damien Rodrigues
- Matthieu Scordia

Professor: Anmar Jarjees

## References

- [Vue Mastery - Intro to Vue 3](https://www.youtube.com/watch?v=s9URD3PefTk)
- [vue.js-basic-app](https://github.com/anmarjarjees/vue.js-basic-app)
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Vue.js Guide](https://vuejs.org/guide/introduction.html)
