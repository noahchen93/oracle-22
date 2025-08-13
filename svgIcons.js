// This file contains SVG icon utilities and additional icons if needed

// Function to create an SVG icon
function createSvgIcon(name, options = {}) {
    // Define the icons paths
    const icons = {
        sun: {
            viewBox: '0 0 24 24',
            path: '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>'
        },
        moon: {
            viewBox: '0 0 24 24',
            path: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>'
        },
        play: {
            viewBox: '0 0 24 24',
            path: '<polygon points="5 3 19 12 5 21 5 3"></polygon>'
        },
        pause: {
            viewBox: '0 0 24 24',
            path: '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
        },
        prev: {
            viewBox: '0 0 24 24',
            path: '<polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" y1="19" x2="5" y2="5"></line>'
        },
        next: {
            viewBox: '0 0 24 24',
            path: '<polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19"></line>'
        },
        heart: {
            viewBox: '0 0 24 24',
            path: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>'
        },
        plus: {
            viewBox: '0 0 24 24',
            path: '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>'
        },
        minus: {
            viewBox: '0 0 24 24',
            path: '<line x1="5" y1="12" x2="19" y2="12"></line>'
        }
    };
    
    // Default options
    const width = options.width || '24';
    const height = options.height || '24';
    const svgClass = options.class || '';
    const strokeWidth = options.strokeWidth || '2';
    const color = options.color || 'currentColor';
    
    // Create the SVG element if icon exists
    if (icons[name]) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', width);
        svg.setAttribute('height', height);
        svg.setAttribute('viewBox', icons[name].viewBox);
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', color);
        svg.setAttribute('stroke-width', strokeWidth);
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        
        if (svgClass) {
            svg.setAttribute('class', svgClass);
        }
        
        svg.innerHTML = icons[name].path;
        return svg;
    } else {
        console.error(`Icon "${name}" not found`);
        return null;
    }
}

// Function to replace placeholder SVG elements with actual SVG elements
function initSvgIcons() {
    const placeholders = document.querySelectorAll('[data-icon]');
    
    placeholders.forEach(placeholder => {
        const iconName = placeholder.getAttribute('data-icon');
        const iconOptions = {
            width: placeholder.getAttribute('data-width') || '24',
            height: placeholder.getAttribute('data-height') || '24',
            class: placeholder.getAttribute('data-class') || '',
            strokeWidth: placeholder.getAttribute('data-stroke-width') || '2',
            color: placeholder.getAttribute('data-color') || 'currentColor'
        };
        
        const svgIcon = createSvgIcon(iconName, iconOptions);
        
        if (svgIcon) {
            placeholder.parentNode.replaceChild(svgIcon, placeholder);
        }
    });
}

// Export functions to global scope
window.createSvgIcon = createSvgIcon;
window.initSvgIcons = initSvgIcons;

// Initialize SVG icons when DOM is loaded
document.addEventListener('DOMContentLoaded', initSvgIcons);
