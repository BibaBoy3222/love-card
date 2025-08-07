// Анимация летающих сердечек (фон)
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'flying-heart';
    heart.style.left = Math.random() * 95 + 'vw';
    heart.style.animationDuration = (2 + Math.random() * 2.5) + 's';
    heart.style.opacity = (0.65 + Math.random() * 0.35);
    document.getElementById('hearts').appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
}
setInterval(createHeart, 400);

// --- Новый код всплеска сердечек ---
function heartBurstAtElement(elem, count = 10) {
    const rect = elem.getBoundingClientRect();
    // Новый родитель — глобальный всплывающий слой поверх всего
    let burstLayer = document.getElementById('hearts-burst-layer');
    if (!burstLayer) {
        burstLayer = document.createElement('div');
        burstLayer.id = 'hearts-burst-layer';
        burstLayer.style.position = 'fixed';
        burstLayer.style.left = 0;
        burstLayer.style.top = 0;
        burstLayer.style.width = '100vw';
        burstLayer.style.height = '100vh';
        burstLayer.style.pointerEvents = 'none';
        burstLayer.style.zIndex = 9999; // Слой выше всех!
        document.body.appendChild(burstLayer);
    }
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.className = 'burst-heart';
        heart.style.left = (rect.left + rect.width / 2) + 'px';
        heart.style.top = (rect.top + rect.height / 2) + 'px';
        const angle = (-85 + Math.random() * 170) * (Math.PI/180);
        const dist = 80 + Math.random() * 90;
        const delay = Math.random() * 0.14;
        const colors = ['#ff7db2', '#e75480', '#ffb3d1', '#ffd6ea', '#f174b1'];
        const color = colors[Math.floor(Math.random()*colors.length)];
        heart.style.setProperty('--angle', angle + 'rad');
        heart.style.setProperty('--dist', dist + 'px');
        heart.style.setProperty('--burst-delay', delay + 's');
        heart.style.background = color;
        burstLayer.appendChild(heart);
        setTimeout(() => heart.remove(), 2200); // дольше живут
    }
}

// Burst hearts CSS (автоматически добавляется)
const burstStyle = document.createElement('style');
burstStyle.textContent = `
.burst-heart {
    position: fixed;
    width: 18px; height: 18px;
    background: #ffb3d1;
    border-radius: 60% 60% 60% 60%;
    transform: rotate(-45deg) scale(1);
    box-shadow: 0 1px 8px #ffc1de7a;
    opacity: 1;
    z-index: 99999;
    pointer-events: none;
    animation: burst-heart-fly 1.8s cubic-bezier(.53,0,.62,1) forwards;
    animation-delay: var(--burst-delay, 0s);
}
.burst-heart::before, .burst-heart::after {
    content: '';
    position: absolute;
    width: 18px; height: 18px;
    background: inherit;
    border-radius: 50%;
}
.burst-heart::before {
    left: 9px; top: 0;
}
.burst-heart::after {
    left: 0; top: -9px;
}
@keyframes burst-heart-fly {
    0% {
        opacity: 1;
        transform: translate(0,0) rotate(-45deg) scale(0.9);
        filter: blur(0px);
    }
    60% {
        opacity: 1;
        filter: blur(0.7px);
    }
    85% {
        opacity: 0.7;
        filter: blur(2.1px);
    }
    100% {
        opacity: 0;
        transform:
            translate(
                calc(cos(var(--angle,0)) * var(--dist,100px)),
                calc(sin(var(--angle,0)) * var(--dist,100px))
            )
            rotate(-45deg) scale(1.2);
        filter: blur(2.8px);
    }
}
`;
document.head.appendChild(burstStyle);
