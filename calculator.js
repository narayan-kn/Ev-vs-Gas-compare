// Vehicle Cost Calculator - Gas, Hybrid, and EV

// Get all input elements - Gas Car
const gasPriceInput = document.getElementById('gasPrice');
const mpgInput = document.getElementById('mpg');
const milesPerYearInput = document.getElementById('milesPerYear');

// EV inputs
const electricityRateInput = document.getElementById('electricityRate');
const milesPerKwhInput = document.getElementById('milesPerKwh');
const evMilesPerYearInput = document.getElementById('evMilesPerYear');
const totalKwhPerYearInput = document.getElementById('totalKwhPerYear');

// Hybrid inputs
const hybridGasPriceInput = document.getElementById('hybridGasPrice');
const hybridMpgInput = document.getElementById('hybridMpg');
const hybridElectricityRateInput = document.getElementById('hybridElectricityRate');
const hybridMilesPerKwhInput = document.getElementById('hybridMilesPerKwh');
const electricMilesPercentInput = document.getElementById('electricMilesPercent');
const hybridMilesPerYearInput = document.getElementById('hybridMilesPerYear');

const calculateBtn = document.getElementById('calculateBtn');

// Toggle buttons and sections
const milesBtnToggle = document.getElementById('milesBtn');
const kwhBtnToggle = document.getElementById('kwhBtn');
const milesInputsSection = document.getElementById('milesInputs');
const kwhInputsSection = document.getElementById('kwhInputs');

let inputMode = 'miles'; // 'miles' or 'kwh'

// Get all output elements
const gasCostDisplay = document.getElementById('gasCost');
const gasBreakdownDisplay = document.getElementById('gasBreakdown');
const evCostDisplay = document.getElementById('evCost');
const evBreakdownDisplay = document.getElementById('evBreakdown');
const hybridCostDisplay = document.getElementById('hybridCost');
const hybridBreakdownDisplay = document.getElementById('hybridBreakdown');

const gasAnnualCostDisplay = document.getElementById('gasAnnualCost');
const hybridAnnualCostDisplay = document.getElementById('hybridAnnualCost');
const evAnnualCostDisplay = document.getElementById('evAnnualCost');
const gasCostPerMileDisplay = document.getElementById('gasCostPerMile');
const hybridCostPerMileDisplay = document.getElementById('hybridCostPerMile');
const evCostPerMileDisplay = document.getElementById('evCostPerMile');
const bestValueDisplay = document.getElementById('bestValue');
const savingsDisplay = document.getElementById('savings');
const percentSavingsDisplay = document.getElementById('percentSavings');
const gasFiveYearDisplay = document.getElementById('gasFiveYear');
const hybridFiveYearDisplay = document.getElementById('hybridFiveYear');
const evFiveYearDisplay = document.getElementById('evFiveYear');
const winnerBannerDisplay = document.getElementById('winnerBanner');

// Toggle between input modes
milesBtnToggle.addEventListener('click', () => {
    inputMode = 'miles';
    milesBtnToggle.classList.add('active');
    kwhBtnToggle.classList.remove('active');
    milesInputsSection.style.display = 'block';
    kwhInputsSection.style.display = 'none';
    calculateCosts();
});

kwhBtnToggle.addEventListener('click', () => {
    inputMode = 'kwh';
    kwhBtnToggle.classList.add('active');
    milesBtnToggle.classList.remove('active');
    kwhInputsSection.style.display = 'block';
    milesInputsSection.style.display = 'none';
    calculateCosts();
});

// Calculate costs function
function calculateCosts() {
    // Get gas car input values
    const gasPrice = parseFloat(gasPriceInput.value) || 0;
    const mpg = parseFloat(mpgInput.value) || 0;
    const milesPerYear = parseFloat(milesPerYearInput.value) || 0;
    
    const electricityRate = parseFloat(electricityRateInput.value) || 0;
    
    // Get hybrid input values
    const hybridGasPrice = parseFloat(hybridGasPriceInput.value) || 0;
    const hybridMpg = parseFloat(hybridMpgInput.value) || 0;
    const hybridElectricityRate = parseFloat(hybridElectricityRateInput.value) || 0;
    const hybridMilesPerKwh = parseFloat(hybridMilesPerKwhInput.value) || 0;
    const electricMilesPercent = parseFloat(electricMilesPercentInput.value) || 0;
    const hybridMilesPerYear = parseFloat(hybridMilesPerYearInput.value) || 0;
    
    let kwhNeeded;
    let evMilesPerYear;
    
    // Calculate EV based on input mode
    if (inputMode === 'miles') {
        const milesPerKwh = parseFloat(milesPerKwhInput.value) || 0;
        evMilesPerYear = parseFloat(evMilesPerYearInput.value) || 0;
        
        if (mpg === 0 || milesPerKwh === 0 || hybridMpg === 0 || hybridMilesPerKwh === 0) {
            alert('Please ensure all efficiency values (MPG, Miles Per kWh) are not zero.');
            return;
        }
        
        kwhNeeded = evMilesPerYear / milesPerKwh;
        totalKwhPerYearInput.value = Math.round(kwhNeeded);
    } else {
        kwhNeeded = parseFloat(totalKwhPerYearInput.value) || 0;
        
        if (mpg === 0 || hybridMpg === 0 || hybridMilesPerKwh === 0) {
            alert('Please ensure all efficiency values are not zero.');
            return;
        }
        
        evMilesPerYear = milesPerYear;
    }
    
    // Calculate Gas Car Costs
    const gallonsNeeded = milesPerYear / mpg;
    const annualGasCost = gallonsNeeded * gasPrice;
    const gasCostPerMile = milesPerYear > 0 ? annualGasCost / milesPerYear : 0;
    
    // Calculate EV Costs
    const annualEVCost = kwhNeeded * electricityRate;
    const evCostPerMile = evMilesPerYear > 0 ? annualEVCost / evMilesPerYear : 0;
    
    // Calculate Hybrid Costs
    const electricMiles = hybridMilesPerYear * (electricMilesPercent / 100);
    const gasMiles = hybridMilesPerYear * (1 - electricMilesPercent / 100);
    
    const hybridKwhNeeded = electricMiles / hybridMilesPerKwh;
    const hybridGallonsNeeded = gasMiles / hybridMpg;
    
    const hybridElectricCost = hybridKwhNeeded * hybridElectricityRate;
    const hybridGasCost = hybridGallonsNeeded * hybridGasPrice;
    const annualHybridCost = hybridElectricCost + hybridGasCost;
    const hybridCostPerMile = hybridMilesPerYear > 0 ? annualHybridCost / hybridMilesPerYear : 0;
    
    // Update Gas Car Display
    gasCostDisplay.textContent = `$${annualGasCost.toFixed(2)}`;
    gasBreakdownDisplay.textContent = `${gallonsNeeded.toFixed(1)} gallons @ $${gasPrice.toFixed(2)}/gal`;
    
    // Update EV Display
    evCostDisplay.textContent = `$${annualEVCost.toFixed(2)}`;
    evBreakdownDisplay.textContent = `${kwhNeeded.toFixed(1)} kWh @ $${electricityRate.toFixed(3)}/kWh`;
    
    // Update Hybrid Display
    hybridCostDisplay.textContent = `$${annualHybridCost.toFixed(2)}`;
    hybridBreakdownDisplay.textContent = `${electricMilesPercent}% electric (${hybridKwhNeeded.toFixed(1)} kWh), ${(100-electricMilesPercent)}% gas (${hybridGallonsNeeded.toFixed(1)} gal)`;
    
    // Find the cheapest option
    const costs = [
        { name: 'Gas', cost: annualGasCost },
        { name: 'Hybrid', cost: annualHybridCost },
        { name: 'EV', cost: annualEVCost }
    ];
    
    costs.sort((a, b) => a.cost - b.cost);
    const cheapest = costs[0];
    const mostExpensive = costs[2];
    
    const savings = mostExpensive.cost - cheapest.cost;
    const percentSavings = mostExpensive.cost > 0 ? (savings / mostExpensive.cost) * 100 : 0;
    
    // Update Comparison Display
    gasAnnualCostDisplay.textContent = `$${annualGasCost.toFixed(2)}`;
    hybridAnnualCostDisplay.textContent = `$${annualHybridCost.toFixed(2)}`;
    evAnnualCostDisplay.textContent = `$${annualEVCost.toFixed(2)}`;
    
    gasCostPerMileDisplay.textContent = `$${gasCostPerMile.toFixed(4)}`;
    hybridCostPerMileDisplay.textContent = `$${hybridCostPerMile.toFixed(4)}`;
    evCostPerMileDisplay.textContent = `$${evCostPerMile.toFixed(4)}`;
    
    // Update Best Value
    bestValueDisplay.textContent = `${cheapest.name} is cheapest`;
    bestValueDisplay.style.color = '#4ade80';
    
    savingsDisplay.textContent = `$${savings.toFixed(2)} saved vs ${mostExpensive.name}`;
    savingsDisplay.style.color = '#4ade80';
    
    percentSavingsDisplay.textContent = `${percentSavings.toFixed(1)}% savings`;
    percentSavingsDisplay.style.color = '#4ade80';
    
    // Update 5-Year Costs
    gasFiveYearDisplay.textContent = `$${(annualGasCost * 5).toFixed(2)}`;
    hybridFiveYearDisplay.textContent = `$${(annualHybridCost * 5).toFixed(2)}`;
    evFiveYearDisplay.textContent = `$${(annualEVCost * 5).toFixed(2)}`;
    
    // Update Winner Banner
    const fiveYearSavings = (mostExpensive.cost - cheapest.cost) * 5;
    winnerBannerDisplay.textContent = `💰 ${cheapest.name} saves $${fiveYearSavings.toFixed(2)} over 5 years compared to ${mostExpensive.name}`;
    winnerBannerDisplay.style.background = 'rgba(74, 222, 128, 0.3)';
    
    // Add animation effect
    animateResults();
}

// Animate results
function animateResults() {
    const elements = [
        gasCostDisplay, 
        hybridCostDisplay,
        evCostDisplay, 
        savingsDisplay
    ];
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.3s ease';
            element.style.opacity = '1';
            element.style.transform = 'scale(1)';
        }, index * 100);
    });
}

// Auto-calculate on input change
const allInputs = [
    gasPriceInput, 
    mpgInput, 
    milesPerYearInput,
    electricityRateInput, 
    milesPerKwhInput, 
    evMilesPerYearInput,
    totalKwhPerYearInput,
    hybridGasPriceInput,
    hybridMpgInput,
    hybridElectricityRateInput,
    hybridMilesPerKwhInput,
    electricMilesPercentInput,
    hybridMilesPerYearInput
];

allInputs.forEach(input => {
    input.addEventListener('input', calculateCosts);
});

// Calculate button click
calculateBtn.addEventListener('click', calculateCosts);

// Sync miles per year between sections
milesPerYearInput.addEventListener('input', () => {
    evMilesPerYearInput.value = milesPerYearInput.value;
    hybridMilesPerYearInput.value = milesPerYearInput.value;
    calculateCosts();
});

evMilesPerYearInput.addEventListener('input', () => {
    milesPerYearInput.value = evMilesPerYearInput.value;
    hybridMilesPerYearInput.value = evMilesPerYearInput.value;
    calculateCosts();
});

hybridMilesPerYearInput.addEventListener('input', () => {
    milesPerYearInput.value = hybridMilesPerYearInput.value;
    evMilesPerYearInput.value = hybridMilesPerYearInput.value;
    calculateCosts();
});

// Sync gas prices
gasPriceInput.addEventListener('input', () => {
    hybridGasPriceInput.value = gasPriceInput.value;
    calculateCosts();
});

hybridGasPriceInput.addEventListener('input', () => {
    gasPriceInput.value = hybridGasPriceInput.value;
    calculateCosts();
});

// Sync electricity rates
electricityRateInput.addEventListener('input', () => {
    hybridElectricityRateInput.value = electricityRateInput.value;
    calculateCosts();
});

hybridElectricityRateInput.addEventListener('input', () => {
    electricityRateInput.value = hybridElectricityRateInput.value;
    calculateCosts();
});

// Initial calculation on page load
window.addEventListener('load', calculateCosts);

// Made with Bob
