/*
    Efrei Coffee Shop
    **********************************
    main.js => creates our ROOT Vue application.

    The root app holds the "shared" data of the website:
    - the list of products (coffee, matcha, gear)
    - the shopping cart
    - the reviews
    - the membership status (premium)

    Each product is displayed by the <product-card> component
    (see js/components/ProductCard.js) which receives its data through PROPS
    and talks back to this root app by EMITTING custom events.

    Vue version: Vue 3 (CDN) - Options API
*/

/*
    LESSON 2 - Creating the Vue App
    ********************************
    Vue.createApp({ }) receives an "options object".
    We mount the app on <div id="app"> at the end of index.html:
        const mountedApp = app.mount('#app')
*/
const app = Vue.createApp({
    data() {
        return {
            // LESSON 2 - Displaying data with {{ }} (text interpolation)
            shopName: 'Efrei Coffee Shop',
            tagline: 'Shipping is $7.99 anywhere in Canada. Club members never pay for shipping.',

            // LESSON 3 - Attribute binding: used with :src and :href
            heroMatcha: 'img/hero-matcha.jpg',
            heroCoffee: 'img/hero-coffee.jpg',
            instagramUrl: 'https://www.instagram.com/',

            // LESSON 3 - the map (Google Maps) is an <iframe> with :src="mapUrl"
            address: 'Queen St W & Spadina Ave, Toronto, ON',
            mapUrl: 'https://maps.google.com/maps?q=Queen%20St%20W%20%26%20Spadina%20Ave%2C%20Toronto%2C%20ON&z=16&output=embed',
            openingHours: [
                { days: 'Monday to Friday', hours: '7 am to 7 pm' },
                { days: 'Saturday and Sunday', hours: '8 am to 6 pm' }
            ],

            // LESSON 9 - passed down to every <product-card> as a PROP
            // LESSON 11 - controlled by a checkbox with v-model
            premium: false,

            // Open / close the mobile menu and the cart (LESSON 6 + 7)
            menuOpen: false,
            cartOpen: false,

            // The selected category: 'all', 'coffee', 'matcha' or 'gear'
            activeCategory: 'all',

            // LESSON 5 - List rendering with v-for
            navLinks: [
                { label: 'Shop', href: '#shop' },
                { label: 'Brew Guide', href: '#brew' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'Visit us', href: '#visit' },
                { label: 'About', href: 'about.html' }
            ],

            categories: [
                { id: 'all', label: 'Everything' },
                { id: 'coffee', label: 'Coffee' },
                { id: 'matcha', label: 'Matcha' },
                { id: 'drinks', label: 'Drinks' },
                { id: 'gear', label: 'Brewing gear' }
            ],

            /*
                Our products:
                *************
                Every product has a list of "variants" (size or color).
                Each variant has its own image, price and quantity (stock),
                like the colors of the piano in our class example.
                > quantity > 10       => "In stock"
                > quantity 1 to 10    => "Almost sold out"
                > quantity 0          => "Out of stock"
            */
            products: [
                // ---------------- COFFEE ----------------
                {
                    id: 101,
                    name: 'Ethiopia Yirgacheffe',
                    category: 'coffee',
                    description: 'A bright, floral light roast from the highlands of Yirgacheffe.',
                    features: ['Light roast', 'Notes: jasmine, bergamot, peach', 'Washed process', 'Perfect for pour-over'],
                    variants: [
                        { id: 1011, label: '250 g', color: '#e9b949', image: 'img/products/ethiopia-250g.jpg', price: 19.5, quantity: 24 },
                        { id: 1012, label: '1 kg', color: '#e9b949', image: 'img/products/ethiopia-1kg.jpg', price: 64, quantity: 4 }
                    ]
                },
                {
                    id: 102,
                    name: 'Colombia Huila',
                    category: 'coffee',
                    description: 'A smooth, sweet medium roast that everyone loves.',
                    features: ['Medium roast', 'Notes: caramel, red apple, cocoa', 'Great for drip and espresso'],
                    variants: [
                        { id: 1021, label: '250 g', color: '#c8643b', image: 'img/products/colombia-250g.jpg', price: 17, quantity: 30 },
                        { id: 1022, label: '1 kg', color: '#c8643b', image: 'img/products/colombia-1kg.jpg', price: 56, quantity: 12 }
                    ]
                },
                {
                    id: 103,
                    name: 'Midnight Espresso Blend',
                    category: 'coffee',
                    description: 'Our bold house blend for espresso and milk drinks.',
                    features: ['Dark roast', 'Brazil & Guatemala', 'Notes: dark chocolate, hazelnut', 'Thick crema'],
                    variants: [
                        { id: 1031, label: '250 g', color: '#3b2a20', image: 'img/products/midnight-250g.jpg', price: 16, quantity: 40 },
                        { id: 1032, label: '1 kg', color: '#3b2a20', image: 'img/products/midnight-1kg.jpg', price: 52, quantity: 0 }
                    ]
                },
                {
                    id: 104,
                    name: 'Mexico Decaf',
                    category: 'coffee',
                    description: 'All the flavour, none of the caffeine. Swiss Water Process.',
                    features: ['Medium roast', 'Chemical-free decaf', 'Notes: milk chocolate, almond'],
                    variants: [
                        { id: 1041, label: '250 g', color: '#7a8a99', image: 'img/products/decaf-250g.jpg', price: 18, quantity: 0 },
                        { id: 1042, label: '1 kg', color: '#7a8a99', image: 'img/products/decaf-1kg.jpg', price: 58, quantity: 0 }
                    ]
                },

                // ---------------- MATCHA ----------------
                {
                    id: 201,
                    brand: 'Uji Hills',
                    name: 'Ceremonial Matcha',
                    category: 'matcha',
                    description: 'First-harvest matcha from Uji, Kyoto. Vibrant, creamy and naturally sweet.',
                    features: ['Ceremonial grade', 'Stone-ground', 'Best whisked with water at 80°C'],
                    variants: [
                        { id: 2011, label: '30 g', color: '#4f7a3a', image: 'img/products/ceremonial-30g.jpg', price: 36, quantity: 15 },
                        { id: 2012, label: '100 g', color: '#4f7a3a', image: 'img/products/ceremonial-100g.jpg', price: 98, quantity: 3 }
                    ]
                },
                {
                    id: 202,
                    brand: 'Uji Hills',
                    name: 'Latte Grade Matcha',
                    category: 'matcha',
                    description: 'A stronger matcha made for lattes, smoothies and baking.',
                    features: ['Latte / culinary grade', 'Bold flavour that cuts through milk', 'Great value'],
                    variants: [
                        { id: 2021, label: '100 g', color: '#8fa35a', image: 'img/products/latte-100g.jpg', price: 32, quantity: 50 },
                        { id: 2022, label: '250 g', color: '#8fa35a', image: 'img/products/latte-250g.jpg', price: 68, quantity: 8 }
                    ]
                },
                {
                    id: 203,
                    name: 'Matcha Bowl (Chawan)',
                    category: 'matcha',
                    description: 'A wide ceramic bowl, so you have room to whisk a good foam.',
                    features: ['Ceramic', '400 ml', 'Dishwasher safe'],
                    variants: [
                        { id: 2031, label: 'Yellow', color: '#d8d43a', image: 'img/products/bowl-yellow.jpg', price: 42, quantity: 6 },
                        { id: 2032, label: 'White', color: '#f4f4f0', image: 'img/products/bowl-white.jpg', price: 38, quantity: 0 }
                    ]
                },
                {
                    id: 204,
                    name: 'Bamboo Whisk',
                    category: 'matcha',
                    description: 'The traditional chasen with 100 prongs, for a smooth, foamy matcha.',
                    features: ['100 prongs', 'Handmade from bamboo', 'Soak in warm water before using'],
                    variants: [
                        { id: 2041, label: 'Natural bamboo', color: '#d9b77a', image: 'img/products/whisk-natural.jpg', price: 28, quantity: 20 }
                    ]
                },

                // ---------------- DRINKS (to order at the counter) ----------------
                {
                    id: 401,
                    name: 'Matcha Latte',
                    category: 'drinks',
                    description: 'Our ceremonial matcha whisked with steamed milk.',
                    features: ['Oat milk at no extra cost', 'Add vanilla or honey on request', 'Ready in about 3 minutes'],
                    variants: [
                        { id: 4011, label: 'Hot', color: '#c0392b', image: 'img/products/drink-matcha-latte-hot.jpg', price: 5.75, quantity: 40 },
                        { id: 4012, label: 'Iced', color: '#8ec5e6', image: 'img/products/drink-matcha-latte-iced.jpg', price: 6.25, quantity: 40 }
                    ]
                },
                {
                    id: 402,
                    name: 'Caffe Latte',
                    category: 'drinks',
                    description: 'A double espresso with lots of steamed milk.',
                    features: ['Made with our Midnight Espresso Blend', 'Oat milk at no extra cost'],
                    variants: [
                        { id: 4021, label: 'Hot', color: '#c0392b', image: 'img/products/drink-latte-hot.jpg', price: 5.25, quantity: 40 },
                        { id: 4022, label: 'Iced', color: '#8ec5e6', image: 'img/products/drink-latte-iced.jpg', price: 5.75, quantity: 40 }
                    ]
                },
                {
                    id: 403,
                    name: 'Espresso',
                    category: 'drinks',
                    description: 'Short, strong and served right away.',
                    features: ['Made with our Midnight Espresso Blend', 'Single: 30 ml, double: 60 ml'],
                    variants: [
                        { id: 4031, label: 'Single', color: '#6b4226', image: 'img/products/drink-espresso-single.jpg', price: 3.25, quantity: 60 },
                        { id: 4032, label: 'Double', color: '#3b2a20', image: 'img/products/drink-espresso-double.jpg', price: 3.95, quantity: 60 }
                    ]
                },
                {
                    id: 404,
                    name: 'Cappuccino',
                    category: 'drinks',
                    description: 'Espresso, steamed milk and a thick layer of foam.',
                    features: ['8 oz cup', 'Cocoa powder on top on request'],
                    variants: [
                        { id: 4041, label: 'Hot', color: '#c0392b', image: 'img/products/drink-cappuccino.jpg', price: 4.75, quantity: 40 }
                    ]
                },
                {
                    id: 405,
                    name: 'Americano',
                    category: 'drinks',
                    description: 'A double espresso topped up with hot water, or poured over ice.',
                    features: ['12 oz cup', 'Ask for a splash of milk'],
                    variants: [
                        { id: 4051, label: 'Hot', color: '#c0392b', image: 'img/products/drink-americano-hot.jpg', price: 3.95, quantity: 40 },
                        { id: 4052, label: 'Iced', color: '#8ec5e6', image: 'img/products/drink-americano-iced.jpg', price: 4.25, quantity: 40 }
                    ]
                },
                {
                    id: 406,
                    name: 'Cold Brew',
                    category: 'drinks',
                    description: 'Coffee steeped in cold water for 18 hours, with a splash of milk.',
                    features: ['Smooth and not bitter', 'We make a limited amount every morning'],
                    variants: [
                        { id: 4061, label: 'Iced', color: '#8ec5e6', image: 'img/products/drink-cold-brew.jpg', price: 5.50, quantity: 4 }
                    ]
                },

                // ---------------- BREWING GEAR ----------------
                {
                    id: 301,
                    name: 'Precision Coffee Scale',
                    category: 'gear',
                    description: 'Weigh your beans and your water, and time your brew.',
                    features: ['0.1 g precision', 'Built-in timer', 'Auto-tare', 'USB-C rechargeable'],
                    variants: [
                        { id: 3011, label: 'Matte black', color: '#2a2a2a', image: 'img/products/scale-black.jpg', price: 54, quantity: 14 },
                        { id: 3012, label: 'White', color: '#f2f0ea', image: 'img/products/scale-white.jpg', price: 54, quantity: 9 }
                    ]
                },
                {
                    id: 302,
                    name: 'Ceramic Cone Dripper',
                    category: 'gear',
                    description: 'The classic cone dripper for a clean, bright pour-over.',
                    features: ['Size 02 (1 to 4 cups)', 'Spiral ribs for even extraction', 'Dishwasher safe'],
                    variants: [
                        { id: 3021, label: 'White', color: '#f7f5ef', image: 'img/products/dripper-white.jpg', price: 29, quantity: 22 },
                        { id: 3022, label: 'Red', color: '#c8322b', image: 'img/products/dripper-red.jpg', price: 29, quantity: 5 },
                        { id: 3023, label: 'Pink', color: '#e8b4b0', image: 'img/products/dripper-pink.jpg', price: 32, quantity: 0 }
                    ]
                },
                {
                    id: 303,
                    name: 'Paper Coffee Filters',
                    category: 'gear',
                    description: 'Cone filters (size 02) that fit our dripper. Pack of 100.',
                    features: ['Size 02', 'Pack of 100', 'Rinse before brewing'],
                    variants: [
                        { id: 3031, label: 'Natural', color: '#d8c4a0', image: 'img/products/filters-natural.jpg', price: 8, quantity: 100 },
                        { id: 3032, label: 'White', color: '#ffffff', image: 'img/products/filters-white.jpg', price: 8.5, quantity: 60 }
                    ]
                },
                {
                    id: 304,
                    name: 'Gooseneck Kettle',
                    category: 'gear',
                    description: 'A long, thin spout to pour slowly and evenly over your coffee.',
                    features: ['1 L capacity', 'Gooseneck spout', 'Use 93°C water for coffee, 80°C for matcha'],
                    variants: [
                        { id: 3041, label: 'Matte black', color: '#2b2b2b', image: 'img/products/kettle-black.jpg', price: 89, quantity: 6 },
                        { id: 3042, label: 'Steel', color: '#b9bec4', image: 'img/products/kettle-steel.jpg', price: 69, quantity: 3 },
                        { id: 3043, label: 'White', color: '#f2f0ea', image: 'img/products/kettle-white.jpg', price: 89, quantity: 11 }
                    ]
                },
                {
                    id: 305,
                    name: 'Hand Coffee Grinder',
                    category: 'gear',
                    description: 'Grind your beans just before brewing, from fine to coarse.',
                    features: ['Steel burrs', 'Adjustable grind size', 'No electricity needed'],
                    variants: [
                        { id: 3051, label: 'Black', color: '#2b2b2b', image: 'img/products/grinder-black.jpg', price: 119, quantity: 4 },
                        { id: 3052, label: 'Classic wood', color: '#8a5a3c', image: 'img/products/grinder-wood.jpg', price: 49, quantity: 8 }
                    ]
                }
            ],

            brewGuides: [
                {
                    title: 'Pour-over coffee',
                    steps: ['Weigh 15 g of coffee, ground medium-fine', 'Rinse the paper filter with hot water',
                        'Pour 250 g of water at 93°C in slow circles', 'Enjoy after about 3 minutes']
                },
                {
                    title: 'Traditional matcha',
                    steps: ['Sift 2 g of matcha into your bowl', 'Add 70 ml of water at 80°C',
                        'Whisk quickly in a "W" shape for 20 seconds', 'Drink right away while it is foamy']
                },
                {
                    title: 'Iced matcha latte',
                    steps: ['Whisk 3 g of latte matcha with 40 ml of water', 'Fill a glass with ice and 200 ml of milk',
                        'Pour the matcha on top', 'Add honey or vanilla syrup if you like']
                }
            ],

            // The shopping cart: the items added by <product-card>
            cart: [],

            // The reviews: new ones are added by the <review-form> component (LESSON 10 + 11)
            reviews: [
                { name: 'Sofia', product: 'Ethiopia Yirgacheffe', rating: 5, review: 'So floral and fruity! It tastes like tea with peaches.', recommend: 'Yes' },
                { name: 'Karim', product: 'Ceremonial Matcha', rating: 4, review: 'Very smooth and not bitter at all. A bit expensive, but you only need 2 g per bowl.', recommend: 'Yes' },
                { name: 'Maya', product: 'Matcha Latte', rating: 5, review: 'The best matcha latte on Queen West. Not too sweet, and oat milk is free.', recommend: 'Yes' },
                { name: 'Daniel', product: 'Midnight Espresso Blend', rating: 4, review: 'Rich and chocolatey. The 1 kg bag was sold out, so I took two small ones.', recommend: 'Yes' },
                { name: 'Priya', product: 'Precision Coffee Scale', rating: 5, review: 'Small, precise, and the timer makes pour-over so much easier.', recommend: 'Yes' },
                { name: 'Lucas', product: 'Cold Brew', rating: 3, review: 'Good taste, but there were only a few left at 11 am. Come early!', recommend: 'Yes' },
                { name: 'Omar', product: 'Ceramic Cone Dripper', rating: 2, review: 'Nice design, but mine arrived with a small chip on the edge.', recommend: 'No' },
                { name: 'Emily', product: 'Cappuccino', rating: 4, review: 'Perfect foam every time. A little small for the price.', recommend: 'Yes' },
                { name: 'Chloe', product: 'Gooseneck Kettle', rating: 5, review: 'I can finally pour slowly. It looks great on the counter too.', recommend: 'Yes' }
            ]
        }
    }, // end data()

    /*
        LESSON 6 - Event Handling
        *************************
        "methods" are the functions we call from our template with v-on (@click...)
        or when one of our components emits a custom event.
    */
    methods: {
        setCategory(categoryId) {
            this.activeCategory = categoryId;
        },

        /*
            LESSON 10 - Communicating events
            ********************************
            Runs when a <product-card> emits the "add-to-cart" event:
                <product-card @add-to-cart="addToCart"></product-card>
            "item" is the object sent with: this.$emit('add-to-cart', item)
        */
        addToCart(item) {
            this.cart.push(item);
        },

        // Runs when <cart-panel> emits "remove-from-cart" with the index of the item
        removeFromCart(index) {
            // splice(index, 1) removes 1 element at this position
            this.cart.splice(index, 1);
        },

        // Runs when <review-form> emits "review-submitted" with the new review
        addReview(review) {
            this.reviews.push(review);
        }
    }, // end methods

    /*
        LESSON 8 - Computed Properties
        ******************************
        Values calculated from our data. Vue recalculates them automatically
        when the data they use changes.
        We use them like normal properties: {{ currentYear }} NOT {{ currentYear() }}
    */
    computed: {
        // The products of the selected category
        filteredProducts() {
            if (this.activeCategory === 'all') {
                return this.products;
            }
            return this.products.filter(product => product.category === this.activeCategory);
        },

        // Footer year (replaces document.getElementById("year") from our class example)
        currentYear() {
            return new Date().getFullYear();
        }
    } // end computed
}); // end Vue.createApp()

/*
    IMPORTANT:
    We do NOT mount the app here.
    First we load the component files (js/components/*.js) which register
    their components on this "app", THEN we mount it at the end of index.html.
*/
