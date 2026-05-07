document.addEventListener('DOMContentLoaded', () => {
    const decorations = document.getElementById('decorations');
    const envelopeScreen = document.getElementById('envelope-screen');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const mainCard = document.getElementById('main-card');
    
    const plate = document.getElementById('plate');
    const layers = [
        document.getElementById('layer3'), 
        document.getElementById('filling2'),
        document.getElementById('layer2'), 
        document.getElementById('filling1'),
        document.getElementById('layer1') 
    ];
    const frosting = document.getElementById('frosting');
    const candle = document.getElementById('candle');
    const flame = document.getElementById('flame');
    const birthdayText = document.getElementById('birthday-text');


    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart-particle');
        heart.innerHTML = '❤️';
        
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-20px';
        
        const size = Math.random() * 15 + 10 + 'px';
        heart.style.fontSize = size;
        
        const colors = ['#ff4d6d', '#ff8fa3', '#ffb7c5', '#d81b60'];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        heart.style.animationDuration = Math.random() * 3 + 2 + 's';
        decorations.appendChild(heart);
        
        setTimeout(() => heart.remove(), 5000);
    }


    function startCelebration() {
        let delay = 500;

        
        setTimeout(() => plate.classList.add('animate-in'), delay);
        delay += 800;


        layers.forEach((layer) => {
            setTimeout(() => layer.classList.add('animate-in'), delay);
            delay += 600;
        });

        setTimeout(() => frosting.classList.add('animate-in'), delay);
        delay += 800;


        setTimeout(() => candle.classList.add('animate-in'), delay);
        delay += 800;


        setTimeout(() => flame.classList.add('flame-active'), delay);
        delay += 500;


        setTimeout(() => {
            birthdayText.classList.add('fade-in');
            setInterval(createHeart, 200);
            for(let i = 0; i < 30; i++) {
                setTimeout(createHeart, i * 50);
            }
        }, delay);
    }


    envelopeWrapper.addEventListener('click', () => {
        if (!envelopeWrapper.classList.contains('open')) {
            envelopeWrapper.classList.add('open');
            

            setTimeout(() => {
                envelopeScreen.style.opacity = '0';
                setTimeout(() => {
                    envelopeScreen.classList.add('hidden');
                    mainCard.classList.remove('hidden');
                    setTimeout(() => {
                        mainCard.classList.add('fade-in');
                        startCelebration();
                    }, 100);
                }, 800);
            }, 1500);
        }
    });
});
