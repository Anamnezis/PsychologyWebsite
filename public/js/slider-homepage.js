class AutoSlider {
    constructor(container) {
        this.container = container;
        this.slidesContainer = container.querySelector('.slides-container');
        this.cards = container.querySelectorAll('.title-card')

        this.currentCard = 0;
        this.cardsCount = this.cards.length;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 500;
        this.transitionDuration = 1000;
        this.isTransitioning = false;

        this.init();
    }

    init() {
        console.log('current first', this.currentCard)
        this.startAutoPlay();
        this.addEventListeners();
        // this.updateSlider(true);
    }

    async nextSlide() {
        if (this.isTransitioning) return;

        this.isTransitioning = true;
        this.stopAutoPlay();

        const current = this.currentCard;

        this.cards[current].classList.remove('prev');
        this.cards[current].classList.add('active');

        await this.delay(7500);

        this.cards[current].classList.remove('active');
        await this.delay(this.transitionDuration);
        this.cards[current].classList.add('prev');

        this.currentCard = (this.currentCard + 1) % this.cardsCount;;

        this.isTransitioning = false;
        this.startAutoPlay();
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    addEventListeners() {
        this.slidesContainer.addEventListener('mouseenter', () => {
            this.stopAutoPlay();
        });

        this.slidesContainer.addEventListener('mouseleave', () => {
            this.startAutoPlay();
        });

        // Останавливаем автоплей при переходе на другую вкладку
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                console.log('stop')
                this.stopAutoPlay();
            } else {
                console.log('start')
                this.startAutoPlay();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const autoSlider = new AutoSlider(document.querySelector('.js-slider-homepage'));
});
