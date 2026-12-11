/*
    <cart-panel> component
    **********************
    The cart that slides in from the right (Bootstrap "offcanvas").

    PROPS (LESSON 9):
    - items => the list of items in the cart (it belongs to the root app)

    EMITS (LESSON 10):
    - 'close'            => close the cart
    - 'remove-from-cart' => remove the item at this index
*/
app.component('cart-panel', {
    props: {
        items: {
            type: Array,
            required: true
        }
    },

    emits: ['close', 'remove-from-cart'],

    template:
    /*html*/
    `<div class="offcanvas offcanvas-end cart-panel">
        <div class="offcanvas-header border-bottom">
            <h2 class="offcanvas-title h4">Your cart ({{ items.length }})</h2>
            <button type="button" class="btn-close" @click="close" aria-label="Close"></button>
        </div>

        <div class="offcanvas-body">
            <!-- LESSON 4 - v-if / v-else -->
            <p v-if="items.length === 0" class="mt-4">Your cart is empty. Pick a coffee or a matcha in the shop.</p>

            <div v-else>
                <ul class="list-group list-group-flush mb-3">
                    <!-- LESSON 5 - v-for with the index (we need it to remove the item) -->
                    <li v-for="(item, index) in items" :key="index" class="list-group-item bg-transparent px-0 d-flex gap-3 align-items-center">
                        <img :src="item.image" :alt="item.name" width="60" height="60">
                        <div class="flex-grow-1">
                            <p class="fw-bold small mb-0">{{ item.name }}</p>
                            <p class="small text-body-secondary mb-0">{{ item.variant }}</p>
                        </div>
                        <div class="text-end">
                            <p class="fw-bold mb-0">{{ '$' + item.price.toFixed(2) }}</p>
                            <button type="button" class="btn btn-link btn-sm p-0 text-body-secondary" @click="removeItem(index)">Remove</button>
                        </div>
                    </li>
                </ul>

                <!-- LESSON 8 - "total" is a computed property -->
                <p class="d-flex justify-content-between fs-5 fw-bold">
                    <span>Total</span>
                    <span>{{ '$' + total.toFixed(2) }}</span>
                </p>
            </div>
        </div>
    </div>`,


    methods: {
        close() {
            this.$emit('close');
        },
        removeItem(index) {
            this.$emit('remove-from-cart', index);
        }
    },

    computed: {
        // Adds the prices of all the items
        total() {
            let sum = 0;
            for (let item of this.items) {
                sum = sum + item.price;
            }
            return sum;
        }
    }
});
