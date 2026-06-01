// ========== DADOS DA FAZENDA ==========
let farmData = { 
    water: 2350, 
    carbon: 1850, 
    forest: 22, 
    productivity: 4.8,
    agro: 75
};

const limits = { 
    water: 3000, 
    carbon: 2500, 
    forest: 50, 
    productivity: 10,
    agro: 100
};

// ========== PREVISÃO DO TEMPO ==========
const weatherTypes = [
    { icon: "☀️", desc: "Ensolarado", tempMin: 26, tempMax: 34, humidity: [40, 55], wind: [5, 12], feels: "+2", bg: "linear-gradient(135deg, #fbbf24, #f59e0b)" },
    { icon: "🌤️", desc: "Parcialmente Nublado", tempMin: 23, tempMax: 29, humidity: [55, 70], wind: [8, 15], feels: "+1", bg: "linear-gradient(135deg, #94a3b8, #64748b)" },
    { icon: "⛅", desc: "Nublado", tempMin: 20, tempMax: 25, humidity: [65, 80], wind: [10, 18], feels: "0", bg: "linear-gradient(135deg, #6b7280, #4b5563)" },
    { icon: "🌧️", desc: "Chuvoso", tempMin: 18, tempMax: 22, humidity: [80, 95], wind: [15, 25], feels: "-1", bg: "linear-gradient(135deg, #475569, #334155)" },
    { icon: "⛈️", desc: "Tempestade", tempMin: 16, tempMax: 20, humidity: [85, 98], wind: [25, 40], feels: "-2", bg: "linear-gradient(135deg, #1e293b, #0f172a)" },
    { icon: "🌫️", desc: "Nevoeiro", tempMin: 14, tempMax: 18, humidity: [90, 99], wind: [3, 8], feels: "-1", bg: "linear-gradient(135deg, #9ca3af, #6b7280)" },
    { icon: "🌦️", desc: "Chuva Fraca", tempMin: 19, tempMax: 24, humidity: [75, 88], wind: [10, 16], feels: "0", bg: "linear-gradient(135deg, #5b7c99, #3b5a7a)" },
    { icon: "☁️", desc: "Muito Nublado", tempMin: 17, tempMax: 22, humidity: [70, 85], wind: [8, 14], feels: "-1", bg: "linear-gradient(135deg, #7c8da6, #5a6a82)" },
    { icon: "🔥", desc: "Calor Extremo", tempMin: 32, tempMax: 40, humidity: [25, 40], wind: [5, 10], feels: "+4", bg: "linear-gradient(135deg, #ef4444, #dc2626)" },
    { icon: "❄️", desc: "Frio Intenso", tempMin: 5, tempMax: 12, humidity: [50, 65], wind: [12, 20], feels: "-3", bg: "linear-gradient(135deg, #93c5fd, #60a5fa)" },
    { icon: "💨", desc: "Ventania", tempMin: 18, tempMax: 24, humidity: [45, 60], wind: [30, 50], feels: "-2", bg: "linear-gradient(135deg, #a1a1aa, #71717a)" }
];

let currentWeather = weatherTypes[0];
const weekDays = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

function getRandomWeather() {
    const randomIndex = Math.floor(Math.random() * weatherTypes.length);
    return { ...weatherTypes[randomIndex] };
}

function getRandomTemp(weather) {
    return Math.floor(Math.random() * (weather.tempMax - weather.tempMin + 1) + weather.tempMin);
}

function getRandomHumidity(weather) {
    return Math.floor(Math.random() * (weather.humidity[1] - weather.humidity[0] + 1) + weather.humidity[0]);
}

function getRandomWind(weather) {
    return Math.floor(Math.random() * (weather.wind[1] - weather.wind[0] + 1) + weather.wind[0]);
}

function updateWeather() {
    const newWeather = getRandomWeather();
    currentWeather = newWeather;
    const temp = getRandomTemp(currentWeather);
    const humidity = getRandomHumidity(currentWeather);
    const wind = getRandomWind(currentWeather);
    let feelsLike = temp;
    if (currentWeather.feels === "+2") feelsLike = temp + 2;
    else if (currentWeather.feels === "+1") feelsLike = temp + 1;
    else if (currentWeather.feels === "0") feelsLike = temp;
    else if (currentWeather.feels === "-1") feelsLike = temp - 1;
    else if (currentWeather.feels === "-2") feelsLike = temp - 2;
    else if (currentWeather.feels === "-3") feelsLike = temp - 3;
    else if (currentWeather.feels === "+4") feelsLike = temp + 4;
    
    document.getElementById('weatherIcon').innerHTML = currentWeather.icon;
    document.getElementById('weatherDesc').innerHTML = currentWeather.desc;
    document.getElementById('weatherTemp').innerHTML = temp + '°C';
    document.getElementById('weatherHumidity').innerHTML = humidity + '%';
    document.getElementById('weatherWind').innerHTML = wind + ' km/h';
    document.getElementById('weatherFeels').innerHTML = feelsLike + '°';
    
    const weatherWidget = document.getElementById('weatherWidget');
    weatherWidget.style.background = currentWeather.bg;
    
    let forecastHTML = '';
    for (let i = 1; i <= 7; i++) {
        const forecastWeather = getRandomWeather();
        const forecastTemp = getRandomTemp(forecastWeather);
        const dayIndex = (new Date().getDay() + i) % 7;
        forecastHTML += `
            <div class="forecast-day">
                <div>${weekDays[dayIndex]}</div>
                <div class="forecast-icon">${forecastWeather.icon}</div>
                <div class="forecast-temp">${forecastTemp}°</div>
            </div>
        `;
    }
    document.getElementById('weatherForecast').innerHTML = forecastHTML;
}

setInterval(() => {
    updateWeather();
    showNotification(`🌤️ Clima atualizado: ${currentWeather.desc}`);
}, 60000);

// ========== FUNÇÃO PARA ATUALIZAR PRODUTIVIDADE BASEADA NO AGROTÓXICO ==========
function updateProductivityByAgro() {
    let targetProd;
    
    if (farmData.agro === 0) {
        targetProd = 6.5;
    } else {
        targetProd = 4.8 + (farmData.agro / 100) * 4.2;
        targetProd = Math.min(9.0, targetProd);
    }
    
    farmData.productivity = farmData.productivity * 0.7 + targetProd * 0.3;
    farmData.productivity = Math.min(9.5, Math.max(3.0, farmData.productivity));
}

// ========== FUNÇÕES DE CÁLCULO ==========
function calculateProfit() {
    let waterBonus = Math.max(0, (limits.water - farmData.water) / limits.water) * 60000;
    let carbonBonus = Math.max(0, (limits.carbon - farmData.carbon) / limits.carbon) * 50000;
    let forestBonus = (farmData.forest / 40) * 45000;
    let prodBonus = (farmData.productivity / 8) * 55000;
    let agroBonus = farmData.agro === 0 ? 60000 : Math.max(0, (limits.agro - farmData.agro) / limits.agro) * 40000;
    
    let total = 45000 + waterBonus + carbonBonus + forestBonus + prodBonus + agroBonus;
    return Math.max(30000, Math.floor(total));
}

function calculateScore() {
    let scores = [
        Math.max(0, 100 - (farmData.water / limits.water) * 100),
        Math.max(0, 100 - (farmData.carbon / limits.carbon) * 100),
        (farmData.forest / limits.forest) * 100,
        (farmData.productivity / limits.productivity) * 100,
        farmData.agro === 0 ? 100 : Math.max(0, 100 - (farmData.agro / limits.agro) * 100)
    ];
    return Math.floor(scores.reduce((a,b) => a+b, 0) / 5);
}

function updateRiskLevel() {
    const riskElement = document.getElementById('riskLevel');
    const riskDesc = document.getElementById('riskDescription');
    
    if (farmData.agro === 0) {
        riskElement.innerHTML = 'ZERO';
        riskElement.className = 'risk-level risk-zero';
        riskDesc.innerHTML = 'Fazenda livre de agrotóxicos!';
    } else if (farmData.agro <= 20) {
        riskElement.innerHTML = 'BAIXO';
        riskElement.className = 'risk-level risk-low';
        riskDesc.innerHTML = 'Uso consciente de defensivos';
    } else if (farmData.agro <= 50) {
        riskElement.innerHTML = 'MODERADO';
        riskElement.className = 'risk-level risk-medium';
        riskDesc.innerHTML = 'Uso moderado de defensivos';
    } else {
        riskElement.innerHTML = 'ALTO';
        riskElement.className = 'risk-level risk-high';
        riskDesc.innerHTML = 'Uso elevado de defensivos';
    }
}

// ========== ATUALIZAR INTERFACE ==========
function updateUI() {
    document.getElementById('waterValue').innerHTML = farmData.water.toLocaleString();
    document.getElementById('carbonValue').innerHTML = farmData.carbon.toLocaleString();
    document.getElementById('forestValue').innerHTML = farmData.forest.toFixed(1) + '%';
    document.getElementById('prodValue').innerHTML = farmData.productivity.toFixed(1);
    
    const agroElement = document.getElementById('agroValue');
    const agroIcon = document.getElementById('agroIcon');
    if (farmData.agro === 0) {
        agroElement.innerHTML = '0<span style="font-size:18px;">%</span>';
        agroIcon.innerHTML = '🌱';
        agroIcon.className = 'metric-icon purple';
    } else {
        agroElement.innerHTML = farmData.agro.toFixed(0) + '<span style="font-size:18px;">%</span>';
        agroIcon.innerHTML = '🧪';
        agroIcon.className = 'metric-icon red';
    }
    
    const waterPct = Math.min(100, (farmData.water / limits.water) * 100);
    const carbonPct = Math.min(100, (farmData.carbon / limits.carbon) * 100);
    const forestPct = Math.min(100, (farmData.forest / limits.forest) * 100);
    const prodPct = Math.min(100, (farmData.productivity / limits.productivity) * 100);
    const agroPct = farmData.agro === 0 ? 0 : Math.min(100, (farmData.agro / limits.agro) * 100);
    
    document.getElementById('waterFillChart').style.width = waterPct + '%';
    document.getElementById('carbonFillChart').style.width = carbonPct + '%';
    document.getElementById('forestFillChart').style.width = forestPct + '%';
    document.getElementById('prodFillChart').style.width = prodPct + '%';
    
    const agroFill = document.getElementById('agroFillChart');
    agroFill.style.width = agroPct + '%';
    if (farmData.agro === 0) {
        agroFill.className = 'chart-fill agro-zero-fill';
    } else {
        agroFill.className = 'chart-fill agro-fill';
    }
    
    document.getElementById('waterCurrentLabel').innerHTML = farmData.water.toLocaleString() + ' m³';
    document.getElementById('carbonCurrentLabel').innerHTML = farmData.carbon.toLocaleString() + ' kg';
    document.getElementById('forestCurrentLabel').innerHTML = farmData.forest.toFixed(1) + '%';
    document.getElementById('prodCurrentLabel').innerHTML = farmData.productivity.toFixed(1) + ' t/ha';
    document.getElementById('agroCurrentLabel').innerHTML = farmData.agro === 0 ? '0%' : farmData.agro.toFixed(0) + '%';
    
    document.getElementById('waterTrend').innerHTML = farmData.water <= 2000 ? '🔻 -15%' : '🔺 +5%';
    document.getElementById('carbonTrend').innerHTML = farmData.carbon <= 1500 ? '🔻 -20%' : '🔺 +8%';
    document.getElementById('forestTrend').innerHTML = farmData.forest >= 30 ? '🔺 +12%' : '🔻 -3%';
    document.getElementById('prodTrend').innerHTML = farmData.productivity >= 6 ? '🔺 +25%' : '🔻 -5%';
    document.getElementById('agroTrend').innerHTML = farmData.agro === 0 ? '✅ ZERO' : (farmData.agro <= 50 ? '🔻 -30%' : '🔺 +15%');
    
    const fills = [
        {el: document.getElementById('waterFillChart'), val: Math.floor(farmData.water) + 'm³', pct: waterPct},
        {el: document.getElementById('carbonFillChart'), val: Math.floor(farmData.carbon) + 'kg', pct: carbonPct},
        {el: document.getElementById('forestFillChart'), val: farmData.forest.toFixed(0) + '%', pct: forestPct},
        {el: document.getElementById('prodFillChart'), val: farmData.productivity.toFixed(1) + 't', pct: prodPct}
    ];
    
    fills.forEach(f => {
        if (f.pct > 15 && f.pct < 100) f.el.innerHTML = f.val;
        else if (f.pct >= 100) f.el.innerHTML = f.val;
        else f.el.innerHTML = '';
    });
    
    if (farmData.agro === 0) {
        agroFill.innerHTML = '0%';
    } else if (agroPct > 15) {
        agroFill.innerHTML = farmData.agro.toFixed(0) + '%';
    } else {
        agroFill.innerHTML = '';
    }
    
    const profit = calculateProfit();
    document.getElementById('profitAmount').innerHTML = `R$ ${profit.toLocaleString('pt-BR')}`;
    document.getElementById('sustainabilityScore').innerHTML = calculateScore() + '/100';
    
    updateRiskLevel();
}

// ========== AÇÕES SUSTENTÁVEIS ==========
const actions = [
    { id: "solar", name: "☀️ Energia Solar", desc: "-15% CO₂ | +5% prod", effect: () => { farmData.carbon = Math.max(700, farmData.carbon * 0.85); farmData.productivity = Math.min(9.2, farmData.productivity + 0.15); return "☀️ Energia Solar instalada!"; } },
    { id: "plantio", name: "🌾 Plantio Direto", desc: "-12% água | +8% prod", effect: () => { farmData.water = Math.max(1350, farmData.water * 0.88); farmData.productivity = Math.min(9.5, farmData.productivity + 0.4); return "🌾 Plantio Direto adotado!"; } },
    { id: "reflorest", name: "🌳 Reflorestamento", desc: "+5% floresta | -9% CO₂", effect: () => { farmData.forest = Math.min(48, farmData.forest + 5); farmData.carbon = Math.max(600, farmData.carbon * 0.91); return "🌳 Reflorestamento realizado!"; } },
    { id: "compost", name: "🔄 Compostagem", desc: "+10% produtividade", effect: () => { farmData.productivity = Math.min(9.3, farmData.productivity + 0.5); return "🔄 Compostagem implementada!"; } },
    { id: "irrigacao", name: "💧 Irrigação Inteligente", desc: "-25% água | +7% prod", effect: () => { farmData.water = Math.max(1200, farmData.water * 0.75); farmData.productivity = Math.min(9.4, farmData.productivity + 0.35); return "💧 Irrigação Inteligente ativada!"; } },
    { id: "agroUp", name: "📈 Usar Agrotóxico", desc: "+20% defensivos", effect: () => { 
        let oldValue = farmData.agro;
        farmData.agro = Math.min(100, farmData.agro + 20);
        updateProductivityByAgro();
        return `📈 Uso de agrotóxico aumentou de ${Math.floor(oldValue)}% para ${Math.floor(farmData.agro)}%! Produtividade: ${farmData.productivity.toFixed(1)} t/ha`;
    } },
    { id: "agroDown", name: "📉 Reduzir Agrotóxico", desc: "-20% defensivos", effect: () => { 
        let oldValue = farmData.agro;
        farmData.agro = Math.max(0, farmData.agro - 20);
        if (farmData.agro < 0.5) farmData.agro = 0;
        updateProductivityByAgro();
        if (farmData.agro === 0) {
            return `🎉 PARABÉNS! Agrotóxico ZERO! Produtividade está em ${farmData.productivity.toFixed(1)} t/ha (média boa)!`;
        }
        return `📉 Uso de agrotóxico reduziu de ${Math.floor(oldValue)}% para ${Math.floor(farmData.agro)}%! Produtividade: ${farmData.productivity.toFixed(1)} t/ha`;
    } },
    { id: "reset", name: "🔄 Reset", desc: "Reiniciar", effect: () => { 
        farmData = { water: 2350, carbon: 1850, forest: 22, productivity: 4.8, agro: 75 }; 
        updateProductivityByAgro();
        return "🔄 Simulação reiniciada!"; 
    } }
];

function executeAction(action) {
    const msg = action.effect();
    updateUI();
    showNotification(msg);
}

function showNotification(msg) {
    const notif = document.createElement('div');
    notif.className = 'notification-toast';
    notif.innerHTML = msg;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

// ========== EXPORTAR PDF ==========
async function exportToPDF() {
    showNotification("📄 Gerando relatório...");
    const element = document.getElementById('reportContent');
    
    try {
        const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#f0f9f4' });
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        const imgWidth = 190;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 10, 0, imgWidth, imgHeight);
        pdf.save(`EcoAgro_${new Date().toLocaleDateString()}.pdf`);
        showNotification("✅ Relatório PDF gerado!");
    } catch (error) {
        showNotification("❌ Erro ao gerar PDF");
    }
}

// ========== INICIALIZAR ==========
function init() {
    const actionsContainer = document.getElementById('actionsButtons');
    actions.forEach(action => {
        const btn = document.createElement('button');
        btn.className = `action-btn`;
        btn.innerHTML = `<div class="btn-icon">${action.name.split(' ')[0]}</div><div class="btn-text"><strong>${action.name}</strong><small>${action.desc}</small></div>`;
        btn.onclick = () => executeAction(action);
        actionsContainer.appendChild(btn);
    });
    
    updateWeather();
    updateProductivityByAgro();
    updateUI();
    document.getElementById('btnExportPDF').addEventListener('click', exportToPDF);
    
    console.log('%c🌱 EcoAgro Dashboard - Agrotóxico afeta produtividade!', 'color: #064e3b; font-size: 16px; font-weight: bold;');
}

init();