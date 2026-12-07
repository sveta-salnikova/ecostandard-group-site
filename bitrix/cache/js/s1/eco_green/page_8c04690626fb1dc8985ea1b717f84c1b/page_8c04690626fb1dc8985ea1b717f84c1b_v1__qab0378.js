
; /* Start:"a:4:{s:4:"full";s:94:"/local/templates/eco_green/components/bitrix/catalog.section/services/script.js?17443636247189";s:6:"source";s:79:"/local/templates/eco_green/components/bitrix/catalog.section/services/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
$(document).ready(function() {
    console.log("DOM ready");
    if($(".multi_button_block").length > 0) {
        const buttons = document.querySelectorAll('.multi_button');
        const contents = document.querySelectorAll('.multi_button_block_content');
        console.log(buttons, contents);
        buttons.forEach((button, index) => {
            button.addEventListener('click', () => {
                // hide all contents
                console.log("click");
                contents.forEach((content) => {
                    content.classList.remove('active');
                });
                buttons.forEach((button) => {
                    button.classList.remove('active');
                })
                // show the content corresponding to the button clicked
                contents[index].classList.add('active');
                buttons[index].classList.add('active');
            });
        });
    }
});


document.querySelectorAll('.tier-details').forEach(button => {
    button.addEventListener('click', function(event) {
        event.preventDefault();

        const containerId = this.getAttribute('data-container');
        const targetContainer = document.getElementById(`container-${containerId}`);
        const parentArticle = this.closest('.pricing-tier'); // Get the parent article
        
        if (parentArticle.classList.contains('active')) {
            return;
        }
        // Check if the clicked container is already open
        if (targetContainer.classList.contains('open')) {
            // Close the container and remove active class
            targetContainer.classList.remove('open');
            targetContainer.style.height = 0;
            parentArticle.classList.remove('active');
        } else {
            // Close all other containers and remove active class from all articles
            document.querySelectorAll('.tariff_container').forEach(container => {
                container.classList.remove('open');
                container.style.height = 0;
            });
            document.querySelectorAll('.pricing-tier').forEach(article => {
                article.classList.remove('active');
            });

            // Open the clicked container and add active class
            targetContainer.classList.add('open');
            targetContainer.style.height = `${targetContainer.scrollHeight}px`;
            parentArticle.classList.add('active');

            // Scroll to the opened container if the screen width is 769px or lower
            if (window.innerWidth <= 769) {
                const containerPosition = targetContainer.getBoundingClientRect().top + window.pageYOffset;
                
                window.scrollTo({
                    top: containerPosition - 50, // Adjust this value if needed
                    behavior: 'smooth'
                });
            }
        }
    });
});

//wrap em in tier container
document.querySelectorAll('.tier-container').forEach(section => {
    section.querySelectorAll('.tier-details2').forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();

            const containerId = this.getAttribute('data-container');
            const targetContainer = section.querySelector(`#container-${containerId}`);
            const parentArticle = this.closest('.pricing-tier');

            if (parentArticle.classList.contains('active')) {
                return;
            }

            // Close all other containers only within the same section
            section.querySelectorAll('.tariff_container').forEach(container => {
                container.classList.remove('open');
                container.style.height = 0;
            });

            section.querySelectorAll('.pricing-tier').forEach(article => {
                article.classList.remove('active');
            });

            // Open the clicked container
            targetContainer.classList.add('open');
            targetContainer.style.height = `${targetContainer.scrollHeight}px`;
            parentArticle.classList.add('active');

            // Scroll to the opened container if screen width is 769px or lower
            if (window.innerWidth <= 769) {
                const containerPosition = targetContainer.getBoundingClientRect().top + window.pageYOffset;

                window.scrollTo({
                    top: containerPosition - 50, // Adjust if needed
                    behavior: 'smooth'
                });
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Function to handle card logic
    function setupMobileCards() {
        const achievementCards = document.querySelectorAll('.achievements_card_textcont_mobile');
        if (!achievementCards.length) return;

        achievementCards.forEach(card => {
            const expandButton = card.querySelector('.achievements_card_textcont_mobile_btn');
            if (!expandButton) return;

            // Calculate initial height (h6 + button + padding)
            const h6 = card.querySelector('h6');
            if (!h6) return;

            // Temporarily expand to measure natural height
            card.style.height = 'auto';
            const buttonBottom = expandButton.getBoundingClientRect().bottom;
            const cardTop = card.getBoundingClientRect().top;
            // const calculatedHeight = buttonBottom - cardTop + 10; // +10px buffer
            const calculatedHeight = buttonBottom - cardTop; // no buffer

            // Set initial collapsed height
            card.style.height = `${calculatedHeight}px`;
            card.style.overflow = 'hidden';

            // Click handler
            expandButton.addEventListener('click', function() {
                this.classList.add('hidden');
                card.style.height = `${card.scrollHeight}px`;
                
                // Optional: Switch to auto after animation
                card.addEventListener('transitionend', () => {
                    card.style.height = 'auto';
                }, { once: true });
            });
        });
    }

    // Check screen width on load
    if (window.innerWidth < 1200) {
        setupMobileCards();
    }

    // Optional: Re-check on window resize (debounced for performance)
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (window.innerWidth < 1200) {
                setupMobileCards();
            } else {
                // Reset cards if screen expands (optional)
                document.querySelectorAll('.achievements_card_textcont_mobile').forEach(card => {
                    card.style.height = '100%';
                    const button = card.querySelector('.achievements_card_textcont_mobile_btn');
                    if (button) button.classList.remove('hidden');
                });
            }
        }, 100);
    });
});
/* End */
;; /* /local/templates/eco_green/components/bitrix/catalog.section/services/script.js?17443636247189*/
