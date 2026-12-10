/*
    about.js
    ********
    A second, small Vue app for the "About" page (about.html).
    Each HTML page has its own Vue application, mounted on its own <div id="app">.

    It reuses the lessons we learned:
    - data() + {{ }} interpolation (LESSON 2)
    - :src / :href bindings (LESSON 3)
    - v-if (LESSON 4) and v-for (LESSON 5)
    - @click (LESSON 6), :class and :style (LESSON 7)
    - computed properties (LESSON 8)
*/
const app = Vue.createApp({
    data() {
        return {
            shopName: 'Efrei Coffee Shop',
            storyImage: 'img/about-shop.jpg',
            menuOpen: false,

            navLinks: [
                { label: 'Shop', href: 'index.html#shop' },
                { label: 'Brew Guide', href: 'index.html#brew' },
                { label: 'Reviews', href: 'index.html#reviews' },
                { label: 'Visit us', href: 'index.html#visit' },
                { label: 'About', href: 'about.html', active: true }
            ],

            values: [
                { title: 'Roasted every week', text: 'Small batches roasted in Toronto, so the coffee you get is never more than a few days old.' },
                { title: 'Matcha from Uji', text: 'Stone-ground in Kyoto. The ceremonial grade is for drinking straight, the latte grade for milk drinks.' },
                { title: 'The right tools', text: 'Scale, dripper, kettle, whisk: the same gear a barista uses, explained in our brew guide.' }
            ],

            /*
                The team
                ********
                Set "coordinator: true" for the team coordinator:
                a badge will appear on their card (v-if).
            */
            team: [
                { name: 'Davy Li', initials: 'DL', color: '#2a1b14', role: 'Front-end developer', coordinator: false },
                { name: 'Amira Belhabib', initials: 'AB', color: '#7fa83a', role: 'Front-end developer', coordinator: false },
                { name: 'Clement Duflot', initials: 'CD', color: '#8a5a3c', role: 'Front-end developer', coordinator: false },
                { name: 'Damien Rodrigues', initials: 'DR', color: '#4d6b1c', role: 'Front-end developer', coordinator: false },
                { name: 'Matthieu Scordia', initials: 'MS', color: '#b07a45', role: 'Front-end developer', coordinator: false }
            ],

            professor: {
                name: 'Anmar Jarjees',
                initials: 'AJ',
                role: 'Professor',
                github: 'https://github.com/anmarjarjees'
            }
        }
    },

    computed: {
        teamCount() {
            return this.team.length;
        },
        currentYear() {
            return new Date().getFullYear();
        }
    }
});
