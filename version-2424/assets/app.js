(function () {
    function ready(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
        } else {
            callback();
        }
    }

    ready(function () {
        var navToggle = document.querySelector('[data-nav-toggle]');
        var mobileNav = document.querySelector('[data-mobile-nav]');
        if (navToggle && mobileNav) {
            navToggle.addEventListener('click', function () {
                mobileNav.classList.toggle('is-open');
            });
        }

        document.querySelectorAll('[data-hero-slider]').forEach(function (slider) {
            var slides = Array.prototype.slice.call(slider.querySelectorAll('[data-hero-slide]'));
            var dots = Array.prototype.slice.call(slider.querySelectorAll('[data-hero-dot]'));
            var current = 0;
            var timer = null;

            function show(index) {
                current = (index + slides.length) % slides.length;
                slides.forEach(function (slide, slideIndex) {
                    slide.classList.toggle('is-active', slideIndex === current);
                });
                dots.forEach(function (dot, dotIndex) {
                    dot.classList.toggle('is-active', dotIndex === current);
                });
            }

            function start() {
                if (slides.length < 2) {
                    return;
                }
                stop();
                timer = window.setInterval(function () {
                    show(current + 1);
                }, 5200);
            }

            function stop() {
                if (timer) {
                    window.clearInterval(timer);
                    timer = null;
                }
            }

            dots.forEach(function (dot) {
                dot.addEventListener('click', function () {
                    show(Number(dot.getAttribute('data-hero-dot')) || 0);
                    start();
                });
            });

            slider.addEventListener('mouseenter', stop);
            slider.addEventListener('mouseleave', start);
            show(0);
            start();
        });

        document.querySelectorAll('[data-filter-scope]').forEach(function (scope) {
            var input = scope.querySelector('[data-filter-input]');
            var clear = scope.querySelector('[data-filter-clear]');
            var chips = Array.prototype.slice.call(scope.querySelectorAll('[data-filter-chip]'));
            var cards = Array.prototype.slice.call(scope.querySelectorAll('[data-filter-card]'));
            var empty = scope.querySelector('[data-filter-empty]');
            var activeChip = '';

            if (scope.hasAttribute('data-query-from-url') && input) {
                var params = new URLSearchParams(window.location.search);
                var query = params.get('q') || '';
                if (query) {
                    input.value = query;
                }
            }

            function normalize(value) {
                return String(value || '').toLowerCase().trim();
            }

            function apply() {
                var query = normalize(input ? input.value : '');
                var chip = normalize(activeChip);
                var visible = 0;

                cards.forEach(function (card) {
                    var haystack = normalize(card.getAttribute('data-search'));
                    var matchQuery = !query || haystack.indexOf(query) !== -1;
                    var matchChip = !chip || haystack.indexOf(chip) !== -1;
                    var matched = matchQuery && matchChip;
                    card.hidden = !matched;
                    if (matched) {
                        visible += 1;
                    }
                });

                if (empty) {
                    empty.hidden = visible !== 0;
                }
            }

            if (input) {
                input.addEventListener('input', apply);
            }

            if (clear) {
                clear.addEventListener('click', function () {
                    if (input) {
                        input.value = '';
                    }
                    activeChip = '';
                    chips.forEach(function (chip) {
                        chip.classList.remove('is-active');
                    });
                    apply();
                });
            }

            chips.forEach(function (chip) {
                chip.addEventListener('click', function () {
                    var value = chip.getAttribute('data-filter-chip') || '';
                    activeChip = activeChip === value ? '' : value;
                    chips.forEach(function (item) {
                        item.classList.toggle('is-active', item === chip && activeChip);
                    });
                    apply();
                });
            });

            apply();
        });
    });
}());
