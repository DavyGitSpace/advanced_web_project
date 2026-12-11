/*
    <review-form> component - form to submit a new review
*/
app.component('review-form', {
    props: {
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

            this.$emit('review-submitted', productReview);

            this.name = '';
            this.product = '';
            this.review = '';
            this.rating = null;
            this.recommend = null;
        }
    }
});
