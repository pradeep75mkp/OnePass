document.addEventListener('DOMContentLoaded', () => {
    const screenContainer = document.getElementById('screen-container');
    const navLinks = document.querySelectorAll('.nav-links li');
    
    // Function to load a screen
    function loadScreen(screenId) {
        const template = document.getElementById(`screen-${screenId}`);
        if (!template) return;
        
        // Clear container and inject template
        screenContainer.innerHTML = '';
        const clone = template.content.cloneNode(true);
        screenContainer.appendChild(clone);
        
        // Re-attach interaction logic for the new screen
        setupScreenInteractions(screenId);
    }
    
    // Setup interactions for specific screens
    function setupScreenInteractions(screenId) {
        if (screenId === 'home') {
            const items = document.querySelectorAll('.credential-card-item');
            items.forEach(item => {
                const topDiv = item.querySelector('.item-top-div');
                const eye = item.querySelector('.fa-eye');
                const span = item.querySelector('.item-pass-layout span');
                const moreBtn = item.querySelector('.fa-external-link-alt');

                // Toggle Expansion
                topDiv.addEventListener('click', () => {
                    const isExpanded = item.classList.contains('expanded');
                    // Collapse all others first (optional, but cleaner)
                    items.forEach(i => i.classList.remove('expanded'));
                    if (!isExpanded) {
                        item.classList.add('expanded');
                    }
                });

                // Eye toggle
                eye.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const isHidden = span.textContent.includes('•');
                    span.textContent = isHidden ? 'SecretPassword123' : '••••••••••••';
                    eye.classList.toggle('fa-eye');
                    eye.classList.toggle('fa-eye-slash');
                });
                
                // Details button in the action bar
                if (moreBtn) {
                    moreBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        document.querySelector('[data-screen="detail"]').click();
                    });
                }
            });
        }
        
        if (screenId === 'settings') {
            const supersafeBtn = document.getElementById('goto-supersafe');
            if (supersafeBtn) {
                supersafeBtn.addEventListener('click', () => {
                    document.querySelector('[data-screen="supersafe"]').click();
                });
            }
        }
        
        // Generic toggle switches
        const toggles = document.querySelectorAll('.toggle-switch');
        toggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                toggle.classList.toggle('active');
            });
        });

        // Back buttons
        const backBtns = document.querySelectorAll('.fa-arrow-left');
        backBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const currentScreen = document.querySelector('.nav-links li.active').dataset.screen;
                if (currentScreen === 'detail') {
                    document.querySelector('[data-screen="home"]').click();
                } else if (currentScreen === 'supersafe') {
                    document.querySelector('[data-screen="settings"]').click();
                }
            });
        });
    }
    
    // Handle Sidebar Clicks
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Load screen
            const screenId = link.dataset.screen;
            loadScreen(screenId);
        });
    });
    
    // Load initial screen (Splash)
    loadScreen('splash');
    
    // Auto-transition from Splash to Login after 3s
    setTimeout(() => {
        const currentActive = document.querySelector('.nav-links li.active').dataset.screen;
        if (currentActive === 'splash') {
            document.querySelector('[data-screen="login"]').click();
        }
    }, 3000);
});
