/*
    <review-list> component
    ***********************
    Displays the reviews received as a PROP (LESSON 9).
    When <review-form> sends a new review, the root app adds it to the
    "reviews" array, and this list is updated automatically (reactivity).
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

        <!-- Bootstrap grid: 1 review per row on phones, 2 per row from tablets -->
        <div class="row row-cols-1 row-cols-md-2 g-4">
            <!-- LESSON 5 - v-for with the index as the key -->
            <div v-for="(review, index) in reviews" :key="index" class="col">
                <div class="review">
                    <!-- The stars:
                         LESSON 5 - "v-for="n in 5"" repeats the star 5 times (n = 1, 2, 3, 4, 5)
                         LESSON 7 - the star is yellow if n <= rating, gray otherwise -->
                    <p class="stars">
                        <span v-for="n in 5" :key="n" :class="n <= review.rating ? 'star-on' : 'star-off'">★</span>
                    </p>
                    <p><strong>{{ review.name }}</strong> about {{ review.product }}</p>
                    <p>"{{ review.review }}"</p>
                    <!-- LESSON 7 - green text if "Yes", red text if "No" -->
                    <p class="small fw-semibold" :class="review.recommend === 'Yes' ? 'text-success' : 'text-danger'">
                        Recommends it: {{ review.recommend }}
                    </p>
                </div>
            </div>
        </div>
    </div>`
});
