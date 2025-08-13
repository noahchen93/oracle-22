// This file contains additional interactive components and functionality

// Function to create neumorphic elements dynamically
function createNeumorphicElement(type, options = {}) {
    const element = document.createElement(options.tag || 'div');
    
    // Add base neumorphic class
    element.classList.add(type);
    
    // Add additional classes if provided
    if (options.className) {
        if (Array.isArray(options.className)) {
            element.classList.add(...options.className);
        } else {
            element.classList.add(options.className);
        }
    }
    
    // Add content if provided
    if (options.content) {
        if (typeof options.content === 'string') {
            element.textContent = options.content;
        } else {
            element.appendChild(options.content);
        }
    }
    
    // Add attributes if provided
    if (options.attributes) {
        for (const [key, value] of Object.entries(options.attributes)) {
            element.setAttribute(key, value);
        }
    }
    
    // Add event listeners if provided
    if (options.events) {
        for (const [event, handler] of Object.entries(options.events)) {
            element.addEventListener(event, handler);
        }
    }
    
    return element;
}

// Function to create a neumorphic button
function createNeumorphicButton(text, options = {}) {
    return createNeumorphicElement('neu-button', {
        tag: 'button',
        content: text,
        className: options.className,
        attributes: options.attributes,
        events: {
            mousedown: function() {
                this.classList.add('animated-press');
                this.classList.remove('animated-release');
            },
            mouseup: function() {
                this.classList.remove('animated-press');
                this.classList.add('animated-release');
            },
            mouseleave: function() {
                if (this.classList.contains('animated-press')) {
                    this.classList.remove('animated-press');
                    this.classList.add('animated-release');
                }
            },
            ...options.events
        }
    });
}

// Function to create a neumorphic card
function createNeumorphicCard(content, options = {}) {
    return createNeumorphicElement('neu-element', {
        content: content,
        className: ['p-6', 'rounded-xl', ...(options.className || [])],
        attributes: options.attributes,
        events: options.events
    });
}

// Function to create neumorphic input
function createNeumorphicInput(placeholder, options = {}) {
    const container = createNeumorphicElement('neu-concave', {
        className: ['p-3', 'rounded-lg', 'flex', 'items-center', ...(options.containerClassName || [])]
    });
    
    const input = document.createElement('input');
    input.type = options.type || 'text';
    input.placeholder = placeholder;
    input.className = 'bg-transparent border-none w-full focus:outline-none text-gray-700 dark:text-gray-300';
    
    if (options.inputClassName) {
        if (Array.isArray(options.inputClassName)) {
            input.classList.add(...options.inputClassName);
        } else {
            input.classList.add(options.inputClassName);
        }
    }
    
    if (options.attributes) {
        for (const [key, value] of Object.entries(options.attributes)) {
            input.setAttribute(key, value);
        }
    }
    
    if (options.events) {
        for (const [event, handler] of Object.entries(options.events)) {
            input.addEventListener(event, handler);
        }
    }
    
    container.appendChild(input);
    
    if (options.icon) {
        const iconContainer = document.createElement('div');
        iconContainer.className = 'ml-2';
        iconContainer.appendChild(options.icon);
        container.appendChild(iconContainer);
    }
    
    return container;
}

// Export functions to global scope to make them available
window.createNeumorphicElement = createNeumorphicElement;
window.createNeumorphicButton = createNeumorphicButton;
window.createNeumorphicCard = createNeumorphicCard;
window.createNeumorphicInput = createNeumorphicInput;
