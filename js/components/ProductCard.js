/*
    LESSON 9 - Components & Props
    *****************************
    <product-card> is a reusable component: we write it ONCE
    and Vue creates one card for every product (v-for in index.html).

    PROPS = the data a component receives from its parent:
        <product-card :product="product" :premium="premium"></product-card>

    - product (Object)  => the product to display
    - premium (Boolean) => is the customer a club member? (free shipping)

    LESSON 10 - Communicating Events
    ********************************
    A component should not change the data of its parent directly.
    It "emits" a custom event instead, and the parent decides what to do:
        this.$emit('add-to-cart', item)
*/
app.component('product-card', {
    props: {
        product: {
            type: Object,
            required: true
        },
        premium: {
            type: Boolean,
            required: true
        }
    },

    emits: ['add-to-cart'],

    template:
    /*html*/
    `<div class="product">
        <div class="product-photo">
            <!-- LESSON 3 - Attribute binding: :src and :alt
                 LESSON 7 - Class binding: the photo is grayed out when the variant is out of stock -->
            <img :src="image" :alt="title" :class="{ 'out-of-stock-img': !inStock }">
        </div>

        <div class="d-flex justify-content-between align-items-baseline gap-3">
            <!-- LESSON 8 - "title" is a computed property -->
            <h3 class="product-name">{{ title }}</h3>
            <!-- LESSON 2 - a JavaScript expression in the template: toFixed(2) shows 2 decimals -->
            <span class="product-price">{{ '$' + price.toFixed(2) }}</span>
        </div>
        <p class="product-desc">{{ product.description }}</p>

        <!-- LESSON 4 - v-if / v-else-if / v-else using the quantity of the selected variant -->
        <p v-if="quantity > 10" class="stock stock-in">Available</p>
        <p v-else-if="quantity > 0" class="stock stock-low">Only {{ quantity }} left</p>
        <p v-else class="stock stock-out">Out of stock</p>

        <!-- LESSON 5 - v-for: one button per variant (size or color)
             LESSON 6 - @mouseover calls a method with the index of the variant
             LESSON 7 - :style for the color dot, :class for the selected variant -->
        <div class="d-flex flex-wrap gap-1">
            <button
                v-for="(variant, index) in product.variants"
                :key="variant.id"
                type="button"
                class="variant"
                :class="{ active: index === selectedVariant }"
                @mouseover="updateVariant(index)"
                @click="updateVariant(index)">
                <span class="color-dot" :style="{ backgroundColor: variant.color }"></span>
                {{ variant.label }}
            </button>
        </div>

        <!-- LESSON 8 + 9 - "shipping" is a computed property that uses the "premium" prop -->
        <p class="small text-body-secondary mb-0">{{ shipping }}</p>

        <!-- LESSON 4 - v-show: the list is hidden with CSS (display: none) -->
        <button type="button" class="small-link" @click="showDetails = !showDetails">
            {{ showDetails ? 'Hide details' : 'Show details' }}
        </button>
        <ul v-show="showDetails" class="small ps-3 mb-0">
            <li v-for="feature in product.features" :key="feature">{{ feature }}</li>
        </ul>

        <!-- LESSON 6 + 7 - @click event, :disabled and :class bindings -->
        <button
            type="button"
            class="btn btn-dark w-100 mt-auto"
            :class="{ 'disabled-btn': !inStock }"
            :disabled="!inStock"
            @click="addToCart">
            Add to cart
        </button>
    </div>`,


    // Data that belongs to THIS card only (each card has its own copy)
    data() {
        return {
            selectedVariant: 0,
            showDetails: false
        }
    },

    methods: {
        updateVariant(index) {
            this.selectedVariant = index;
        },

        addToCart() {
            // LESSON 10 - send the event + the item to the parent (main.js => addToCart)
            this.$emit('add-to-cart', {
                name: this.title,
                variant: this.variant.label,
                image: this.image,
                price: this.price
            });
        }
    },

    // LESSON 8 - Computed properties of the component
    computed: {
        // Brand + name (ex: "Uji Hills Ceremonial Matcha"), or only the name when there is no brand
        title() {
            if (this.product.brand) {
                return this.product.brand + ' ' + this.product.name;
            }
            return this.product.name;
        },
        // The variant (size or color) that is selected
        variant() {
            return this.product.variants[this.selectedVariant];
        },
        image() {
            return this.variant.image;
        },
        price() {
            return this.variant.price;
        },
        quantity() {
            return this.variant.quantity;
        },
        inStock() {
            return this.variant.quantity > 0;
        },
        shipping() {
            // Drinks are made at the shop: no shipping
            if (this.product.category === 'drinks') {
                return 'Order at the counter, pick up in the shop';
            }
            if (this.premium) {
                return 'Shipping: Free';
            }
            return 'Shipping: $7.99';
        }
    }
});
