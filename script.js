document.addEventListener('DOMContentLoaded', () => {
    const greetingElement = document.getElementById('greeting');
    greetingElement.textContent = 'Hello, World!';
    
    // Optional: Animation für einen kleinen Effekt
    greetingElement.style.opacity = 0;
    let opacity = 0;
    const fadeIn = setInterval(() => {
        if (opacity >= 1) clearInterval(fadeIn);
        greetingElement.style.opacity = opacity;
        opacity += 0.05;
    }, 30);
});
