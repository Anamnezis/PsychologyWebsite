class Slider {
    constructor(container) {
        this.container = container;
        this.slidesContainer = container.querySelector('.slides-container');
        this.cards = container.querySelectorAll('.review-card')
        this.prevBtn = container.querySelector('.arrow.prev');
        this.nextBtn = container.querySelector('.arrow.next');

        this.currentCard = 0;
        this.resizeTimeout = null;
        this.cardsCount = this.cards.length;
        this.slidesToShow = 3;

        this.init();
    }

    init() {
        window.addEventListener('resize', this.handleResize.bind(this));
        this.slidesToShow = this.getSlidesToShow();
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        this.updateSlider();
    }

    getSlidesToShow() {
        const width = window.innerWidth;
        console.log(width)
        if (width <= 768) {
            return 1;
        }
        if (width <= 1468) {
            return 2;
        }
        if (width >= 1469) {
            return 3;
        }

    }

    handleResize() {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            const newSlidesToShow = this.getSlidesToShow();
            if (newSlidesToShow !== this.slidesToShow) {
                this.slidesToShow = newSlidesToShow;
                this.currentCard = 0;
                this.updateSlider();
            }
        }, 250)
    }

    next() {
        if (this.currentCard < this.cardsCount - this.slidesToShow) {
            this.currentCard++;
            this.updateSlider();
        }
    }

    prev() {
        if (this.currentCard > 0) {
            this.currentCard--;
            this.updateSlider();
        }
    }

    updateSlider() {
        const slideWidth = 100 / this.slidesToShow;
        this.slidesContainer.style.transform = `translateX(-${this.currentCard * slideWidth}%)`;

        this.cards.forEach(card => {
            card.style.flexBasis = `calc(100% / ${this.slidesToShow})`;
            card.style.maxWidth = `calc(100% / ${this.slidesToShow})`;
        });

        if (this.currentCard === this.cardsCount - this.slidesToShow) {
            this.nextBtn.disabled;
            this.nextBtn.classList.add('invisible');
        } else {
            this.nextBtn.classList.remove('invisible');
        }

        if (this.currentCard === 0) {
            this.prevBtn.disabled;
            this.prevBtn.classList.add('invisible');
        } else {
            this.prevBtn.classList.remove('invisible');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const slider = new Slider(document.querySelector('.js-slider'));
});
