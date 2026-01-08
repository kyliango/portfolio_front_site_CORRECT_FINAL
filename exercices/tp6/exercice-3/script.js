
const helice = document.getElementById('helice');
let isScrolling;

window.addEventListener('scroll', function() {

    
    helice.style.animationPlayState = 'running';

    
    window.clearTimeout(isScrolling);

    
    isScrolling = setTimeout(function() {
        helice.style.animationPlayState = 'paused';
    }, 100);

}, false);