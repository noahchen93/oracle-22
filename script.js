document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Make buttons interactive - add press animation
    const buttons = document.querySelectorAll('.neu-button, .neu-circle');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.classList.add('animated-press');
            this.classList.remove('animated-release');
        });
        
        button.addEventListener('mouseup', function() {
            this.classList.remove('animated-press');
            this.classList.add('animated-release');
        });
        
        button.addEventListener('mouseleave', function() {
            if (this.classList.contains('animated-press')) {
                this.classList.remove('animated-press');
                this.classList.add('animated-release');
            }
        });
    });
    
    // Initialize interactive components
    initSwitch();
    initSlider();
    initTabs();
});

// Initialize switch components
function initSwitch() {
    const switches = document.querySelectorAll('.neu-switch input[type="checkbox"]');
    switches.forEach(switchEl => {
        switchEl.addEventListener('change', function() {
            // Add any additional logic for switch changes here
            console.log('Switch state changed to:', this.checked);
        });
    });
}

// Initialize slider components
function initSlider() {
    const sliders = document.querySelectorAll('.neu-slider-container');
    
    sliders.forEach(slider => {
        const thumb = slider.querySelector('.neu-slider-thumb');
        const progress = slider.querySelector('.neu-slider-progress');
        let isDragging = false;
        
        if (!thumb || !progress) return;
        
        // Handle mouse events for dragging
        thumb.addEventListener('mousedown', () => {
            isDragging = true;
        });
        
        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const rect = slider.getBoundingClientRect();
            const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
            const percent = x / rect.width * 100;
            
            thumb.style.left = `${percent}%`;
            progress.style.width = `${percent}%`;
        });
        
        // Handle slider click to move thumb
        slider.addEventListener('click', (e) => {
            if (e.target === thumb) return;
            
            const rect = slider.getBoundingClientRect();
            const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
            const percent = x / rect.width * 100;
            
            thumb.style.left = `${percent}%`;
            progress.style.width = `${percent}%`;
        });
    });
}

// Initialize tab components
function initTabs() {
    const tabContainers = document.querySelectorAll('.neu-concave > div');
    
    tabContainers.forEach(container => {
        const tabs = container.querySelectorAll('button');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Remove active class from all tabs
                tabs.forEach(t => {
                    t.classList.remove('neu-tab-active');
                    t.classList.add('neu-tab');
                });
                
                // Add active class to clicked tab
                this.classList.add('neu-tab-active');
                this.classList.remove('neu-tab');
            });
        });
    });
}
