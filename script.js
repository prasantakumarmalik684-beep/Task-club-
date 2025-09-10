document.addEventListener('DOMContentLoaded', () => {
    const loadingScene = document.getElementById('loading-scene');
    const mainContent = document.getElementById('main-content');
    const typingTextElement = document.getElementById('typing-text');
    const navTextElement = document.getElementById('animated-nav-text');
    const whatsappShareBtn = document.getElementById('whatsapp-share-btn');
    const claimOfferBtn = document.getElementById('claim-offer-btn');
    const shareCounter = document.getElementById('share-counter');
    const requiredShares = 5;
    
    const textToType = "Task Club";

    // Initialize the share counter to 0 on every page load
    let shareCount = 0;
    localStorage.setItem('shareCount', shareCount);

    // Function to handle the typing effect
    function typeText(element, text, callback) {
        let i = 0;
        element.style.display = 'inline-block';
        const typingInterval = setInterval(() => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
            } else {
                clearInterval(typingInterval);
                if (callback) callback();
            }
        }, 150);
    }

    // Update button state and counter based on share count
    function updateButtonState() {
        shareCounter.textContent = `Shares: ${shareCount}/${requiredShares}`;
        
        if (shareCount >= requiredShares) {
            claimOfferBtn.disabled = false;
            claimOfferBtn.classList.remove('locked');
            claimOfferBtn.classList.add('unlocked');
            claimOfferBtn.innerHTML = '<i class="fas fa-unlock"></i> Claim Offer';
        } else {
            claimOfferBtn.disabled = true;
            claimOfferBtn.classList.remove('unlocked');
            claimOfferBtn.classList.add('locked');
            claimOfferBtn.innerHTML = '<i class="fas fa-lock"></i> Claim Offer';
        }
    }

    // Initial typing animation on loading screen
    typeText(typingTextElement, textToType, () => {
        setTimeout(() => {
            loadingScene.style.opacity = '0';
            setTimeout(() => {
                loadingScene.style.display = 'none';
                mainContent.style.display = 'block';
                // Trigger navbar animation
                typeText(navTextElement, textToType);
            }, 500);
        }, 1000);
    });

    // WhatsApp share button functionality
    whatsappShareBtn.addEventListener('click', () => {
        const pageLink = window.location.href;
        const message = encodeURIComponent(`Check out this incredible opportunity to earn with Task Club! Unlock your offer here: ${pageLink}`);
        const whatsappURL = `whatsapp://send?text=${message}`;

        window.open(whatsappURL, '_blank');

        // Note: The share is counted here as a proxy for a successful share.
        shareCount++;
        localStorage.setItem('shareCount', shareCount);
        console.log(`Shares: ${shareCount}`);
        updateButtonState();
    });

    // Claim Offer button functionality
    claimOfferBtn.addEventListener('click', () => {
        if (claimOfferBtn.classList.contains('unlocked')) {
            window.open('https://cheyu.vip/?promo_code=57EE5558', '_blank');
        }
    });

    // Initial call to set the correct state and counter on page load
    updateButtonState();
});
