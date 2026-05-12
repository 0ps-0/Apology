document.addEventListener('DOMContentLoaded', () => {
    const backgroundMusic = document.getElementById('backgroundMusic');
    const startButton = document.getElementById('startButton');
    const envelopeContainer = document.getElementById('envelopeContainer');
    const unfoldButton = document.getElementById('unfoldButton');
    const finalGreetingElement = document.getElementById('finalGreeting');
    const petalsBg = document.getElementById('petalsBg');

    const steps = {
        step1: document.getElementById('step1'),
        step2: document.getElementById('step2'),
        step3: document.getElementById('step3'),
        step4: document.getElementById('step4'),
    };

    const messageGreeting = "I'm Sorry";

    // Create ambient falling petals on load
    createAmbientPetals();

    function transitionToStep(targetStepId) {
        const currentActive = document.querySelector('.step.active');
        if (currentActive) currentActive.classList.remove('active');
        steps[targetStepId].classList.add('active');
    }

    // --- Step 1: Welcome ---
    startButton.addEventListener('click', () => {
        transitionToStep('step2');
        backgroundMusic.play().catch(() => {});
    });

    // --- Step 2: Envelope ---
    envelopeContainer.addEventListener('click', () => {
        envelopeContainer.classList.add('open');
        const instr = envelopeContainer.querySelector('.click-instruction');
        if (instr) instr.style.opacity = '0';
        setTimeout(() => {
            transitionToStep('step3');
            setTimeout(() => {
                document.getElementById('letterContainer').classList.add('show');
            }, 100);
        }, 700);
    });

    // --- Step 3: Letter ---
    unfoldButton.addEventListener('click', () => {
        transitionToStep('step4');
        startApologyAnimations();
    });

    // --- Step 4: Apology Animations ---
    function startApologyAnimations() {
        typewriterEffect();
        createSoftOrbs();
        createFloatingPetals(20);
    }

    function typewriterEffect() {
        let i = 0;
        finalGreetingElement.textContent = '';
        finalGreetingElement.style.borderRight = '2px solid rgba(232, 160, 173, 0.8)';

        const interval = setInterval(() => {
            if (i < messageGreeting.length) {
                finalGreetingElement.textContent += messageGreeting.charAt(i);
                i++;
            } else {
                clearInterval(interval);
                finalGreetingElement.classList.add('typed');
            }
        }, 110);
    }

    function createSoftOrbs() {
        const container = document.querySelector('.soft-orbs-container');
        const orbs = [
            { color: '#c0687a', size: 300, x: '10%',  y: '20%', dur: '12s' },
            { color: '#8b6fa0', size: 250, x: '70%',  y: '60%', dur: '16s' },
            { color: '#c0687a', size: 200, x: '80%',  y: '10%', dur: '20s' },
            { color: '#d4a96a', size: 180, x: '20%',  y: '75%', dur: '14s' },
        ];

        orbs.forEach((o, i) => {
            const orb = document.createElement('div');
            orb.classList.add('soft-orb');
            orb.style.cssText = `
                width: ${o.size}px;
                height: ${o.size}px;
                background: ${o.color};
                left: ${o.x};
                top: ${o.y};
                animation-duration: ${o.dur};
                animation-delay: ${i * 1.5}s;
            `;
            container.appendChild(orb);
        });
    }

    function createFloatingPetals(count) {
        const container = document.querySelector('.apology-container');
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const petal = document.createElement('div');
                petal.classList.add('petal-float');
                const size = Math.random() * 8 + 6;
                const dur = Math.random() * 6 + 8;
                petal.style.cssText = `
                    left: ${Math.random() * 100}vw;
                    top: -20px;
                    width: ${size}px;
                    height: ${size * 1.3}px;
                    opacity: 0;
                    animation-duration: ${dur}s;
                    background: hsl(${340 + Math.random() * 20}deg, 55%, ${65 + Math.random() * 15}%);
                `;
                container.appendChild(petal);
                petal.addEventListener('animationend', () => petal.remove());
            }, i * 300);
        }
    }

    function createAmbientPetals() {
        for (let i = 0; i < 12; i++) {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            const size = Math.random() * 7 + 6;
            const dur = Math.random() * 10 + 14;
            const delay = Math.random() * 20;
            petal.style.cssText = `
                left: ${Math.random() * 100}vw;
                width: ${size}px;
                height: ${size * 1.4}px;
                animation-duration: ${dur}s;
                animation-delay: ${delay}s;
                opacity: 0;
                background: hsl(${335 + Math.random() * 25}deg, 50%, ${70 + Math.random() * 15}%);
            `;
            petalsBg.appendChild(petal);
        }
    }
});
