//ok.js



// Get modal element
const modal = document.getElementById('loginModal');

// Get all buttons that open the modal
const openLoginBtns = document.querySelectorAll('.open-login');

// Get close button
const closeBtn = document.querySelector('.close-modal');

// Open modal when clicking any button with 'open-login' class
openLoginBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    });
});

// Close modal when clicking X
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scroll
});

// Close modal when clicking outside of it
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

 // Track if we're in login or signup mode
        let isLoginMode = true;

        // Get elements
        const modalTitle = document.getElementById('modal-title');
        const modalSubtitle = document.getElementById('modal-subtitle');
        const submitBtn = document.getElementById('submit-btn');
        const toggleLink = document.getElementById('toggle-mode');
        // Get login form
        const loginForm = document.getElementById('loginForm');

        // Toggle between login and signup
        toggleLink.addEventListener('click', function (event) {
            event.preventDefault();
            isLoginMode = !isLoginMode;

            if (isLoginMode) {
                // Switch to Login mode
                modalTitle.textContent = 'Welcome Back';
                modalSubtitle.textContent = 'Login to stay updated';
                submitBtn.textContent = 'Login';
                toggleLink.textContent = "Don't have an account? Sign Up";
            } else {
                // Switch to Signup mode
                modalTitle.textContent = 'Create Account';
                modalSubtitle.textContent = 'Sign up to get started';
                submitBtn.textContent = 'Sign Up';
                toggleLink.textContent = 'Already have an account? Login';
            }
        });


    
    

// Language converter button (if you want to add functionality later)
const convertBtn = document.getElementById('convert');
convertBtn.addEventListener('click', () => {
    alert('Language conversion feature coming soon!');
    // You can add Nepali/English translation functionality here later
});



