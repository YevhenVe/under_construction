// Form Submission handling via Formspree (Universal)
const notifyForm = document.getElementById('notify-form');
notifyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('email-input');
    const email = emailInput.value;
    const button = notifyForm.querySelector('button');
    const originalText = button.innerText;
    
    // Formspree Endpoint from user
    const formspreeEndpoint = 'https://formspree.io/f/mvzddwwo';
    
    button.disabled = true;
    button.innerText = 'Sending...';
    
    // Send data to Formspree
    fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({ email: email })
    })
    .then(response => {
        if (response.ok) {
            button.innerText = 'Subscribed!';
            button.style.background = '#10b981'; // Success color
            notifyForm.reset();
        } else {
            return response.json().then(data => {
                if (Object.hasOwn(data, 'errors')) {
                    button.innerText = data["errors"].map(error => error["message"]).join(", ");
                } else {
                    button.innerText = 'Oops! Try again.';
                }
                button.style.background = '#ef4444';
            });
        }
    })
    .catch(error => {
        console.error('Error:', error);
        button.innerText = 'Network Error!';
        button.style.background = '#ef4444';
    })
    .finally(() => {
        // Reset button after 3 seconds
        setTimeout(() => {
            button.innerText = originalText;
            button.style.background = '';
            button.disabled = false;
        }, 3000);
    });
});

// Subtle Mouse Movement Parallax
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    
    const card = document.querySelector('.glass-card');
    card.style.transform = `translate(${moveX}px, ${moveY}px)`;
});
