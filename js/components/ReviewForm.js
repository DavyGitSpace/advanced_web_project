/*
    LESSON 11 - Forms & v-model
    ***************************
    v-model creates a TWO-WAY binding between a form field and our data:
    - when the user types, the data changes
    - when the data changes (ex: we empty it after submit), the field changes too

    v-model.number => converts the value to a number (for the rating)

    @submit.prevent => calls onSubmit() and stops the page from reloading

    When the form is complete, the component EMITS the new review
    to the root app (LESSON 10), which adds it to the "reviews" array.
*/
app.component('review-form', {
    props: {
        // The products, to fill the <select> (LESSON 9)
        products: {
            type: Array,
            required: true
        }
    },

    emits: ['review-submitted'],

    template:
    /*html*/
    `<form class="review-form" @submit.prevent="onSubmit">
        <h3 class="h4 mb-3">Write a review</h3>

        <div class="mb-3">
            <label for="name" class="form-label">Name</label>
            <input id="name" type="text" class="form-control" v-model="name">
        </div>

        <div class="mb-3">
            <label for="product" class="form-label">Product</label>
            <select id="product" class="form-select" v-model="product">
                <option v-for="item in products" :key="item.id">{{ item.name }}</option>
            </select>
        </div>

        <div class="mb-3">
            <label for="review" class="form-label">Review</label>
            <textarea id="review" class="form-control" rows="3" v-model="review"></textarea>
        </div>

        <div class="mb-3">
            <label for="rating" class="form-label">Rating</label>
            <select id="rating" class="form-select" v-model.number="rating">
                <option value="5">★★★★★</option>
                <option value="4">★★★★</option>
                <option value="3">★★★</option>
                <option value="2">★★</option>
                <option value="1">★</option>
            </select>
        </div>

        <div class="mb-3">
            <label for="recommend" class="form-label">Would you recommend this product?</label>
            <select id="recommend" class="form-select" v-model="recommend">
                <option>Yes</option>
                <option>No</option>
            </select>
        </div>

        <input type="submit" class="btn btn-dark w-100" value="Post my review">
    </form>`,

    data() {
        return {
            name: '',
            product: '',
            review: '',
            rating: null,
            recommend: null
        }
    },

    methods: {
        onSubmit() {
            // If one field is empty, we stop here
            if (this.name === '' || this.product === '' || this.review === '' || this.rating === null || this.recommend === null) {
                alert('Review is incomplete. Please fill out every field.');
                return;
            }

            let productReview = {
                name: this.name,
                product: this.product,
                review: this.review,
                rating: this.rating,
                recommend: this.recommend
            };

            // LESSON 10 - send the review to the parent (main.js => addReview)
            this.$emit('review-submitted', productReview);

            // Empty the form (thanks to v-model, the fields are emptied too)
            this.name = '';
            this.product = '';
            this.review = '';
            this.rating = null;
            this.recommend = null;
        }
    }
});
