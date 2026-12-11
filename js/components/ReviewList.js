/*
    <review-list> component - displays customer reviews
*/
app.component('review-list', {
    props: {
        reviews: {
            type: Array,
            required: true
        }
    },

    template:
    /*html*/
    `<div>
        <h2 class="section-title mb-4">Reviews</h2>

        <div class="row row-cols-1 row-cols-md-2 g-4">
            <div v-for="(review, index) in reviews" :key="index" class="col">
                <div class="review">
                    <p class="stars">
                        <span v-for="n in 5" :key="n" :class="n <= review.rating ? 'star-on' : 'star-off'">★</span>
                    </p>
                    <p><strong>{{ review.name }}</strong> about {{ review.product }}</p>
                    <p>"{{ review.review }}"</p>
                    <p class="small fw-semibold" :class="review.recommend === 'Yes' ? 'text-success' : 'text-danger'">
                        Recommends it: {{ review.recommend }}
                    </p>
                </div>
            </div>
        </div>
    </div>`
});
