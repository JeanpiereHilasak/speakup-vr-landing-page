const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');
const notificationBtn = document.getElementById('notificationBtn');
const notificationsPanel = document.getElementById('notificationsPanel');
const openLoginBtn = document.getElementById('openLoginBtn');
const closeLoginBtn = document.getElementById('closeLoginBtn');
const loginModal = document.getElementById('loginModal');
const fakeLoginBtn = document.getElementById('fakeLoginBtn');
const ctaButton = document.getElementById('ctaButton');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
const screenTitle = document.getElementById('screenTitle');
const profileForm = document.getElementById('profileForm');
const profileMessage = document.getElementById('profileMessage');
const simulatePracticeBtn = document.getElementById('simulatePracticeBtn');
const simulationCard = document.getElementById('simulationCard');
const timerText = document.getElementById('timerText');
const startPracticeTop = document.getElementById('startPracticeTop');

const tabNames = {
    dashboard: 'Inicio',
    'create-profile': 'Crear perfil',
    profile: 'Mi perfil',
    practice: 'Practicar',
    results: 'Resultados',
    notifications: 'Notificaciones'
};

menuBtn?.addEventListener('click', () => navMenu.classList.toggle('active'));
notificationBtn?.addEventListener('click', () => notificationsPanel.classList.toggle('active'));
openLoginBtn?.addEventListener('click', () => loginModal.classList.add('active'));
closeLoginBtn?.addEventListener('click', () => loginModal.classList.remove('active'));
fakeLoginBtn?.addEventListener('click', () => {
    loginModal.classList.remove('active');
    goToTab('dashboard');
    alert('Ingreso simulado correctamente. Esta demo usa JavaScript y localStorage.');
});
ctaButton?.addEventListener('click', () => {
    loginModal.classList.add('active');
});
startPracticeTop?.addEventListener('click', () => goToTab('practice'));

document.querySelectorAll('[data-go]').forEach(button => {
    button.addEventListener('click', () => goToTab(button.dataset.go));
});

tabButtons.forEach(button => {
    button.addEventListener('click', () => goToTab(button.dataset.tab));
});

function goToTab(tabId) {
    tabButtons.forEach(button => button.classList.toggle('active', button.dataset.tab === tabId));
    tabPanels.forEach(panel => panel.classList.toggle('active', panel.id === tabId));
    screenTitle.textContent = tabNames[tabId] || 'Inicio';
    document.getElementById('demo-app').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getInitials(name) {
    return name
        .trim()
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0].toUpperCase())
        .join('') || 'JP';
}

function loadProfile() {
    const profile = JSON.parse(localStorage.getItem('speakupProfile') || '{}');
    const name = profile.name || 'Jose Jeanpiere Hilasaca';
    const career = profile.career || 'Ingeniería de Sistemas de Información';
    const cycle = profile.cycle || '5to ciclo';
    const level = profile.level || 'Algo nervioso/a';
    const initials = getInitials(name);

    document.getElementById('sidebarName').textContent = name.split(' ')[0] || 'Jeanpiere';
    document.getElementById('sidebarCareer').textContent = career;
    document.getElementById('sidebarAvatar').textContent = initials;
    document.getElementById('profileAvatar').textContent = initials;
    document.getElementById('viewName').textContent = name;
    document.getElementById('viewCareer').textContent = career;
    document.getElementById('viewCycle').textContent = cycle;
    document.getElementById('viewLevel').textContent = level;

    document.getElementById('profileName').value = name;
    document.getElementById('profileCareer').value = career;
    document.getElementById('profileCycle').value = cycle;
    document.getElementById('profileLevel').value = level;
}

profileForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const profile = {
        name: document.getElementById('profileName').value,
        career: document.getElementById('profileCareer').value,
        cycle: document.getElementById('profileCycle').value,
        level: document.getElementById('profileLevel').value
    };
    localStorage.setItem('speakupProfile', JSON.stringify(profile));
    loadProfile();
    profileMessage.classList.add('active');
    setTimeout(() => profileMessage.classList.remove('active'), 2500);
    goToTab('profile');
});

simulatePracticeBtn?.addEventListener('click', () => {
    const scenario = document.getElementById('scenarioSelect').value;
    const duration = document.getElementById('timeSelect').value;
    simulationCard.innerHTML = `
        <i class="fa-solid fa-circle-play"></i>
        <h4>Simulación iniciada</h4>
        <p>Escenario: <strong>${scenario}</strong><br>Duración: <strong>${duration}</strong></p>
        <div class="timer" id="timerText">00:03</div>
        <small>Demo acelerada para la exposición del proyecto.</small>
    `;

    let seconds = 3;
    const interval = setInterval(() => {
        seconds -= 1;
        const timer = document.getElementById('timerText');
        if (timer) timer.textContent = `00:0${seconds}`;
        if (seconds <= 0) {
            clearInterval(interval);
            simulationCard.innerHTML = `
                <i class="fa-solid fa-circle-check"></i>
                <h4>Práctica finalizada</h4>
                <p>Se generó un reporte con claridad, ritmo y muletillas.</p>
                <button class="btn-primary small" id="viewResultsNow">Ver resultados</button>
            `;
            document.getElementById('viewResultsNow').addEventListener('click', () => goToTab('results'));
        }
    }, 900);
});

loadProfile();
