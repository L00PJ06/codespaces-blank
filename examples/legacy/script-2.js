let fonteAtual = 100;
let altoContrasteAtivo = false;
let darkModeAtivo = false;
let reducedMotionAtivo = false;
let modoLeituraAtivo = false;
let magnifierAtivo = false;
let daltonismoMode = '';
let dislexiaAtivo = false;

function toggleLibras() {
    const existingWidget = document.querySelector('[vw="true"]') || document.querySelector('[vw]');

    if (existingWidget) {
        alert('VLibras já está ativado!');
        return;
    }

    const vlibrasContainer = document.createElement('div');
    vlibrasContainer.setAttribute('vw', 'true');
    vlibrasContainer.className = 'enabled';

    const accessButton = document.createElement('div');
    accessButton.setAttribute('vw-access-button', 'true');
    vlibrasContainer.appendChild(accessButton);

    const pluginWrapper = document.createElement('div');
    pluginWrapper.setAttribute('vw-plugin-wrapper', 'true');
    vlibrasContainer.appendChild(pluginWrapper);

    document.body.appendChild(vlibrasContainer);

    const script = document.createElement('script');
    script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    script.async = true;
    script.onload = () => {
        if (window.vlibrasPluginOnLoad) {
            window.vlibrasPluginOnLoad();
        }
        alert('VLibras carregado! Use o botão de Libras que apareceu na página.');
        localStorage.setItem('vlibrasAtivo', 'true');
    };
    script.onerror = () => {
        alert('Erro ao carregar VLibras. Verifique sua conexão e tente novamente.');
    };

    document.head.appendChild(script);
}

function toggleContraste() {
    altoContrasteAtivo = !altoContrasteAtivo;
    document.body.classList.toggle('alto-contraste', altoContrasteAtivo);
    localStorage.setItem('altoContraste', altoContrasteAtivo);
}

function toggleDarkMode() {
    darkModeAtivo = !darkModeAtivo;
    document.body.classList.toggle('dark-mode', darkModeAtivo);
    localStorage.setItem('darkMode', darkModeAtivo);
}

function createMagnifier() {
    const magnifier = document.createElement('div');
    magnifier.id = 'magnifier';
    magnifier.className = 'magnifier';
    document.body.appendChild(magnifier);
    return magnifier;
}

function updateMagnifierPosition(event) {
    const magnifier = document.getElementById('magnifier');
    if (!magnifier) return;

    const x = event.clientX;
    const y = event.clientY;
    magnifier.style.left = `${x + 20}px`;
    magnifier.style.top = `${y + 20}px`;
}

function toggleMagnifier() {
    magnifierAtivo = !magnifierAtivo;
    let magnifier = document.getElementById('magnifier');

    if (!magnifier) {
        magnifier = createMagnifier();
    }

    if (magnifierAtivo) {
        magnifier.style.display = 'block';
        document.addEventListener('mousemove', updateMagnifierPosition);
        localStorage.setItem('magnifierAtivo', 'true');
    } else {
        magnifier.style.display = 'none';
        document.removeEventListener('mousemove', updateMagnifierPosition);
        localStorage.setItem('magnifierAtivo', 'false');
    }
}

function toggleGrayscale() {
    const hasGray = document.body.classList.toggle('grayscale');
    localStorage.setItem('grayscale', hasGray);
}

function toggleLowSaturation() {
    const hasSaturation = document.body.classList.toggle('low-saturation');
    localStorage.setItem('lowSaturation', hasSaturation);
}

function toggleDaltonismo(mode) {
    const body = document.body;
    const modes = ['filter-protanopia', 'filter-deuteranopia', 'filter-tritanopia'];
    modes.forEach((m) => body.classList.remove(m));

    if (daltonismoMode === mode) {
        daltonismoMode = '';
        localStorage.removeItem('daltonismoMode');
        return;
    }

    daltonismoMode = mode;
    body.classList.add(`filter-${mode}`);
    localStorage.setItem('daltonismoMode', mode);
}

function toggleFonteDislexia() {
    dislexiaAtivo = !dislexiaAtivo;
    document.body.classList.toggle('font-dislexia', dislexiaAtivo);
    localStorage.setItem('fontDislexia', dislexiaAtivo);
}

function alterarFonte(delta) {
    fonteAtual = Math.max(70, Math.min(150, fonteAtual + delta));
    document.documentElement.style.fontSize = fonteAtual + '%';
    document.getElementById('fonte-atual').textContent = fonteAtual + '%';
    localStorage.setItem('fonteAtual', fonteAtual);
}

function lerTexto() {
    const utterance = new SpeechSynthesisUtterance(document.body.innerText);
    utterance.lang = 'pt-BR';
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
}

function toggleReducedMotion() {
    reducedMotionAtivo = !reducedMotionAtivo;
    document.body.classList.toggle('reduced-motion', reducedMotionAtivo);
    localStorage.setItem('reducedMotion', reducedMotionAtivo);
}

function toggleModoLeitura() {
    modoLeituraAtivo = !modoLeituraAtivo;
    document.body.classList.toggle('modo-leitura', modoLeituraAtivo);
    localStorage.setItem('modoLeitura', modoLeituraAtivo);
}

function resetarAcessibilidade() {
    document.body.classList.remove(
        'alto-contraste',
        'dark-mode',
        'modo-leitura',
        'grayscale',
        'low-saturation',
        'font-dislexia',
        'filter-protanopia',
        'filter-deuteranopia',
        'filter-tritanopia',
        'reduced-motion'
    );

    const magnifier = document.getElementById('magnifier');
    if (magnifier) {
        magnifier.style.display = 'none';
        document.removeEventListener('mousemove', updateMagnifierPosition);
        magnifierAtivo = false;
    }

    document.documentElement.style.fontSize = '100%';
    fonteAtual = 100;
    document.getElementById('fonte-atual').textContent = '100%';

    localStorage.clear();
    alert('Todas as configurações foram resetadas!');
}

const btn = document.getElementById('btn-acessibilidade');
const menu = document.getElementById('menu-content');

btn.addEventListener('click', () => {
    const isOpen = menu.style.display === 'block';
    menu.style.display = isOpen ? 'none' : 'block';
    btn.setAttribute('aria-expanded', !isOpen);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.style.display === 'block') {
        menu.style.display = 'none';
        btn.setAttribute('aria-expanded', false);
    }
});

window.onload = () => {
    if (localStorage.getItem('altoContraste') === 'true') toggleContraste();
    if (localStorage.getItem('darkMode') === 'true') toggleDarkMode();
    if (localStorage.getItem('fonteAtual')) {
        fonteAtual = parseInt(localStorage.getItem('fonteAtual'));
        document.documentElement.style.fontSize = fonteAtual + '%';
        document.getElementById('fonte-atual').textContent = fonteAtual + '%';
    }
    if (localStorage.getItem('modoLeitura') === 'true') toggleModoLeitura();
    if (localStorage.getItem('reducedMotion') === 'true') toggleReducedMotion();
    if (localStorage.getItem('magnifierAtivo') === 'true') toggleMagnifier();
    if (localStorage.getItem('grayscale') === 'true') toggleGrayscale();
    if (localStorage.getItem('lowSaturation') === 'true') toggleLowSaturation();
    if (localStorage.getItem('daltonismoMode')) toggleDaltonismo(localStorage.getItem('daltonismoMode'));
    if (localStorage.getItem('fontDislexia') === 'true') toggleFonteDislexia();
    if (localStorage.getItem('vlibrasAtivo') === 'true') toggleLibras();
};