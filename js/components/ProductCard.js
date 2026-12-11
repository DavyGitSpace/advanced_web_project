/*
    <product-card> component - displays a product and its variants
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
            <img :src="image" :alt="title" :class="{ 'out-of-stock-img': !inStock }">
        </div>

        <div class="d-flex justify-content-between align-items-baseline gap-3">
            <h3 class="product-name">{{ title }}</h3>
            <span class="product-price">{{ '$' + price.toFixed(2) }}</span>
        </div>
        <p class="product-desc">{{ product.description }}</p>

        <p v-if="quantity > 10" class="stock stock-in">Available</p>
        <p v-else-if="quantity > 0" class="stock stock-low">Only {{ quantity }} left</p>
        <p v-else class="stock stock-out">Out of stock</p>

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

        <p class="small text-body-secondary mb-0">{{ shipping }}</p>

        <button type="button" class="small-link" @click="showDetails = !showDetails">
            {{ showDetails ? 'Hide details' : 'Show details' }}
        </button>
        <ul v-show="showDetails" class="small ps-3 mb-0">
            <li v-for="feature in product.features" :key="feature">{{ feature }}</li>
        </ul>

        <button
            type="button"
            class="btn btn-dark w-100 mt-auto"
            :class="{ 'disabled-btn': !inStock }"
            :disabled="!inStock"
            @click="addToCart">
            Add to cart
        </button>
    </div>`,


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
            this.$emit('add-to-cart', {
                name: this.title,
                variant: this.variant.label,
                image: this.image,
                price: this.price
            });
        }
    },

    computed: {
        title() {
            if (this.product.brand) {
                return this.product.brand + ' ' + this.product.name;
            }
            return this.product.name;
        },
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
