let currentMode = '4band';

const colorCodes = {
    black: { value: 0, multiplier: 1, color: '#000000', nameTH: 'ดำ' },
    brown: { value: 1, multiplier: 10, color: '#964B00', tolerance: 1, nameTH: 'น้ำตาล' },
    red: { value: 2, multiplier: 100, color: '#FF0000', tolerance: 2, nameTH: 'แดง' },
    orange: { value: 3, multiplier: 1000, color: '#FFA500', nameTH: 'ส้ม' },
    yellow: { value: 4, multiplier: 10000, color: '#FFFF00', nameTH: 'เหลือง' },
    green: { value: 5, multiplier: 100000, color: '#008000', tolerance: 0.5, nameTH: 'เขียว' },
    blue: { value: 6, multiplier: 1000000, color: '#0000FF', tolerance: 0.25, nameTH: 'น้ำเงิน' },
    violet: { value: 7, multiplier: 10000000, color: '#8A2BE2', tolerance: 0.1, nameTH: 'ม่วง' },
    gray: { value: 8, multiplier: 100000000, color: '#808080', tolerance: 0.05, nameTH: 'เทา' },
    white: { value: 9, multiplier: 1000000000, color: '#FFFFFF', nameTH: 'ขาว' },
    gold: { multiplier: 0.1, color: '#FFD700', tolerance: 5, nameTH: 'ทอง' },
    silver: { multiplier: 0.01, color: '#C0C0C0', tolerance: 10, nameTH: 'เงิน' }
};

function initializeSelectors() {
    const selectors = {
        value: ['band1', 'band2', 'band3'],
        multiplier: 'multiplier',
        tolerance: 'tolerance'
    };

    // Initialize value bands (1,2,3)
    selectors.value.forEach(bandId => {
        const select = document.getElementById(bandId);
        if (select) {
            for (const [key, data] of Object.entries(colorCodes)) {
                if (data.value !== undefined) {
                    select.add(new Option(data.nameTH, key));
                }
            }
        }
    });

    // Initialize multiplier
    const multiplier = document.getElementById(selectors.multiplier);
    for (const [key, data] of Object.entries(colorCodes)) {
        if (data.multiplier !== undefined) {
            multiplier.add(new Option(data.nameTH, key));
        }
    }

    // Initialize tolerance
    const tolerance = document.getElementById(selectors.tolerance);
    for (const [key, data] of Object.entries(colorCodes)) {
        if (data.tolerance !== undefined) {
            tolerance.add(new Option(data.nameTH, key));
        }
    }

    // Set default values
    document.getElementById('band1').value = 'brown';
    document.getElementById('band2').value = 'black';
    document.getElementById('multiplier').value = 'black';
    document.getElementById('tolerance').value = 'brown';
}

function calculateResistance() {
    const band1Value = colorCodes[document.getElementById('band1').value].value;
    const band2Value = colorCodes[document.getElementById('band2').value].value;
    const band3Value = currentMode === '5band' ? colorCodes[document.getElementById('band3').value].value : 0;
    const multiplierValue = colorCodes[document.getElementById('multiplier').value].multiplier;
    const toleranceValue = colorCodes[document.getElementById('tolerance').value].tolerance;

    let resistance;
    if (currentMode === '4band') {
        resistance = (band1Value * 10 + band2Value) * multiplierValue;
    } else {
        resistance = (band1Value * 100 + band2Value * 10 + band3Value) * multiplierValue;
    }

    updateDisplay(resistance, toleranceValue);
    updateBandColors();
}

function updateDisplay(resistance, tolerance) {
    let displayValue = resistance;
    let unit = 'Ω';

    if (resistance >= 1000000) {
        displayValue = resistance / 1000000;
        unit = 'MΩ';
    } else if (resistance >= 1000) {
        displayValue = resistance / 1000;
        unit = 'kΩ';
    }

    document.getElementById('resistanceValue').textContent = 
        `${displayValue} ${unit} ±${tolerance}%`;
}

function updateBandColors() {
    const bands = ['band1', 'band2', 'band3', 'multiplier', 'tolerance'];
    bands.forEach((bandId, index) => {
        const select = document.getElementById(bandId);
        if (select) {
            const selectedColor = select.value;
            const bandElement = document.getElementById(`bandColor${index + 1}`);
            bandElement.style.backgroundColor = colorCodes[selectedColor].color;
            bandElement.style.border = ['black', 'blue', 'violet', 'brown'].includes(selectedColor) ? 
                '1px solid rgba(255,255,255,0.3)' : 'none';
        }
    });
}

function switchMode(mode) {
    currentMode = mode;
    document.getElementById('mode4band').classList.toggle('active', mode === '4band');
    document.getElementById('mode5band').classList.toggle('active', mode === '5band');
    document.querySelector('.band3-container').style.display = mode === '5band' ? 'block' : 'none';
    document.querySelector('.band3-color').style.display = mode === '5band' ? 'block' : 'none';
    calculateResistance();
}

// Event Listeners
window.addEventListener('load', () => {
    initializeSelectors();
    
    // Add change listeners to all selects
    const selects = ['band1', 'band2', 'band3', 'multiplier', 'tolerance'];
    selects.forEach(id => {
        document.getElementById(id)?.addEventListener('change', calculateResistance);
    });

    // Add mode switch listeners
    document.getElementById('mode4band').addEventListener('click', () => switchMode('4band'));
    document.getElementById('mode5band').addEventListener('click', () => switchMode('5band'));

    // Initial calculation
    calculateResistance();
});
