// Crear nieve
function createSnow() {
    const snow = document.createElement('div');
    snow.className = 'snow';
    const size = Math.random() * 5 + 2;
    snow.style.width = size + 'px';
    snow.style.height = size + 'px';
    snow.style.left = Math.random() * 100 + '%';
    snow.style.animationDuration = (Math.random() * 3 + 2) + 's';
    snow.style.animationDelay = Math.random() * 5 + 's';
    document.body.appendChild(snow);
    
    setTimeout(() => snow.remove(), 8000);
}

setInterval(createSnow, 200);

// Crear las velas
const container = document.getElementById('candlesContainer');
const candles = [];

for (let i = 0; i < 5; i++) {
    const candle = document.createElement('div');
    candle.className = 'candle';
    candle.innerHTML = `
        <div class="flame-container">
            <div class="flame"></div>
            <div class="wick"></div>
        </div>
        <div class="candle-body">
            <div class="wax-drip drip1"></div>
            <div class="wax-drip drip2"></div>
            <div class="wax-drip drip3"></div>
        </div>
    `;
    container.appendChild(candle);
    candles.push({
        element: candle,
        flame: candle.querySelector('.flame'),
        lit: false
    });

    // Click en cada vela
    candle.addEventListener('click', () => toggleCandle(i));
}

function toggleCandle(index) {
    const candle = candles[index];
    candle.lit = !candle.lit;
    
    if (candle.lit) {
        candle.flame.classList.add('lit');
    } else {
        candle.flame.classList.remove('lit');
    }
}

// Botón encender todas
document.getElementById('encenderTodas').addEventListener('click', () => {
    candles.forEach((candle, index) => {
        setTimeout(() => {
            if (!candle.lit) {
                candle.lit = true;
                candle.flame.classList.add('lit');
            }
        }, index * 150);
    });
});

// Botón apagar todas
document.getElementById('apagarTodas').addEventListener('click', () => {
    candles.forEach((candle, index) => {
        setTimeout(() => {
            if (candle.lit) {
                candle.lit = false;
                candle.flame.classList.remove('lit');
            }
        }, index * 150);
    });
});