/**
 * MENU DE ACESSIBILIDADE UNIVERSAL
 * 
 * Um componente de acessibilidade "plugável" e conformante com:
 * - WCAG 2.2 (Web Content Accessibility Guidelines) Nível AA
 * - ABNT NBR 17225 (Acessibilidade em Sítios da Web)
 * 
 * Funcionalidades:
 * 1. Navegação 100% por teclado (Tab, Enter, Escape, Setas)
 * 2. HTML semântico com ARIA (roles, labels, aria-expanded)
 * 3. Alto Contraste (modo 4.5:1 texto / 3:1 UI)
 * 4. Aumentar/Diminuir Fonte (100% a 200%)
 * 5. Modo Escuro/Claro
 * 6. Espaçamento entre linhas e caracteres (dislexia)
 * 7. Redução de Movimentos (prefers-reduced-motion)
 * 8. Integração com VLibras (Libras)
 * 9. Atalhos de Teclado (Alt+0 para abrir menu)
 * 10. Persistência de Preferências (localStorage)
 * 11. Anúncios para Leitores de Tela (NVDA, JAWS, VoiceOver)
 * 
 * Uso (Integração em Qualquer Site):
 * ===================================
 * <script src="https://seu-dominio.com/dist/accessibility-menu.min.js"></script>
 * 
 * Pronto! O menu aparecerá automaticamente no canto inferior direito.
 * 
 * @author [Seu Nome]
 * @license MIT
 * @version 1.0.0
 */

import PreferencesManager from './modules/preferences.js';
import ThemeManager from './modules/theme-manager.js';
import KeyboardNavigation from './modules/keyboard-nav.js';
import ScreenReaderHelper from './modules/screen-reader.js';
import LibrasIntegration from './modules/libras-integration.js';

// Importar estilos CSS
import './styles/base.css';
import './styles/themes.css';
import './styles/animations.css';

const AccessibilityMenu = (function() {
  // Estado privado
  let isInitialized = false;
  let shadowRoot = null;
  let container = null;

  /**
   * Template HTML do Menu
   * Usa HTML semântico: <button>, <nav>, <dialog> (WCAG 1.3.1)
   * ARIA: aria-label, aria-expanded, aria-controls, aria-modal (WCAG 4.1.2)
   */
  const MENU_TEMPLATE = `
    <style id="a11y-styles">
      /* Estilos aqui - serão injetados */
    </style>

    <nav class="a11y-menu-container" aria-label="Menu de Acessibilidade">
      <!-- Botão Toggle (ícone flutuante) -->
      <button 
        class="a11y-menu-toggle" 
        id="a11y-toggle"
        aria-expanded="false" 
        aria-controls="a11y-panel"
        aria-label="Abrir menu de acessibilidade"
      >
        ♿
      </button>

      <!-- Painel do Menu -->
      <div 
        id="a11y-panel" 
        class="a11y-menu-panel" 
        role="dialog" 
        aria-modal="true"
        aria-labelledby="a11y-panel-title"
      >
        <div class="a11y-menu-header">
          <h2 id="a11y-panel-title">Acessibilidade</h2>
        </div>

        <!-- Seção: Aparência -->
        <section class="a11y-menu-section">
          <h3 class="a11y-menu-section-title">Aparência</h3>
          <ul class="a11y-menu-list">
            <!-- Aumentar/Diminuir Fonte -->
            <li class="a11y-menu-list-item">
              <div class="a11y-button-group">
                <button 
                  id="a11y-font-minus" 
                  class="a11y-menu-button" 
                  aria-label="Diminuir tamanho da fonte"
                >
                  A−
                </button>
                <button 
                  id="a11y-font-reset" 
                  class="a11y-menu-button" 
                  aria-label="Resetar tamanho da fonte para padrão"
                >
                  A
                </button>
                <button 
                  id="a11y-font-plus" 
                  class="a11y-menu-button" 
                  aria-label="Aumentar tamanho da fonte"
                >
                  A+
                </button>
              </div>
            </li>

            <!-- Modo Escuro/Claro -->
            <li class="a11y-menu-list-item">
              <label class="a11y-checkbox-container">
                <input 
                  type="checkbox" 
                  id="a11y-dark-mode" 
                  aria-label="Modo escuro"
                />
                <span class="a11y-checkbox-label">Modo Escuro</span>
              </label>
            </li>

            <!-- Alto Contraste -->
            <li class="a11y-menu-list-item">
              <label class="a11y-checkbox-container">
                <input 
                  type="checkbox" 
                  id="a11y-high-contrast" 
                  aria-label="Alto contraste"
                />
                <span class="a11y-checkbox-label">Alto Contraste</span>
              </label>
            </li>

            <!-- Baixa Saturação -->
            <li class="a11y-menu-list-item">
              <label class="a11y-checkbox-container">
                <input 
                  type="checkbox" 
                  id="a11y-low-saturation" 
                  aria-label="Baixa saturação"
                />
                <span class="a11y-checkbox-label">Baixa Saturação</span>
              </label>
            </li>

            <!-- Fonte Disléxica -->
            <li class="a11y-menu-list-item">
              <label class="a11y-checkbox-container">
                <input 
                  type="checkbox" 
                  id="a11y-open-dyslexic" 
                  aria-label="Fonte para dislexia"
                />
                <span class="a11y-checkbox-label">Fonte Disléxica</span>
              </label>
            </li>
          </ul>
        </section>

        <!-- Seção: Conforto -->
        <section class="a11y-menu-section">
          <h3 class="a11y-menu-section-title">Conforto</h3>
          <ul class="a11y-menu-list">
            <!-- Espaçamento -->
            <li class="a11y-menu-list-item">
              <label class="a11y-checkbox-container">
                <input 
                  type="checkbox" 
                  id="a11y-line-spacing" 
                  aria-label="Aumentar espaçamento entre linhas"
                />
                <span class="a11y-checkbox-label">Espaçamento</span>
              </label>
            </li>

            <!-- Redução de Movimentos -->
            <li class="a11y-menu-list-item">
              <label class="a11y-checkbox-container">
                <input 
                  type="checkbox" 
                  id="a11y-reduced-motion" 
                  aria-label="Reduzir movimentos e animações"
                />
                <span class="a11y-checkbox-label">Reduzir Movimentos</span>
              </label>
            </li>
          </ul>
        </section>

        <!-- Seção: Inclusão -->
        <section class="a11y-menu-section">
          <h3 class="a11y-menu-section-title">Inclusão</h3>
          <ul class="a11y-menu-list">
            <!-- VLibras (Libras) -->
            <li class="a11y-menu-list-item">
              <button 
                id="a11y-vlibras" 
                class="a11y-menu-button" 
                aria-label="Ativar tradutor para Libras (Língua Brasileira de Sinais)"
              >
                📹 Ativar Libras
              </button>
            </li>
          </ul>
        </section>

        <!-- Seção: Utilitários -->
        <section class="a11y-menu-section">
          <h3 class="a11y-menu-section-title">Utilitários</h3>
          <ul class="a11y-menu-list">
            <li class="a11y-menu-list-item">
              <button
                id="a11y-magnifier"
                class="a11y-menu-button"
                aria-label="Ativar máscara de leitura"
              >
                📖 Máscara de Leitura
              </button>
            </li>
            <li class="a11y-menu-list-item">
              <button 
                id="a11y-reset" 
                class="a11y-menu-button" 
                aria-label="Resetar todas as preferências de acessibilidade"
              >
                ↺ Resetar
              </button>
            </li>
          </ul>
        </section>
      </div>
    </nav>
  `;

  /**
   * CSS consolidado (base + themes + animations)
   */
  const CONSOLIDATED_CSS = `
    /* Variáveis CSS */
    :host {
      --a11y-primary-color: #005a9c;
      --a11y-primary-dark: #003d6b;
      --a11y-bg-light: #ffffff;
      --a11y-text-light: #000000;
      --a11y-border-light: #cccccc;
      --a11y-bg-dark: #1e1e1e;
      --a11y-text-dark: #ffffff;
      --a11y-border-dark: #404040;
      --a11y-focus-color: #005a9c;
      --a11y-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      --a11y-base-font-size: 16px;
    }

    * {
      box-sizing: border-box;
    }

    .a11y-menu-container {
      position: fixed;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      z-index: 999999;
      font-family: var(--a11y-font-family);
      font-size: var(--a11y-base-font-size);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
    }

    .a11y-menu-toggle {
      position: relative;
      z-index: 100;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: none;
      background-color: var(--a11y-primary-color);
      color: var(--a11y-bg-light);
      font-size: 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      transition: background-color 0.2s ease;
    }

    .a11y-menu-toggle:hover {
      background-color: var(--a11y-primary-dark);
    }

    .a11y-menu-toggle:focus-visible {
      outline: 2px solid var(--a11y-focus-color);
      outline-offset: 2px;
    }

    .a11y-menu-panel {
      display: none;
      position: absolute;
      /* Aparece à esquerda do botão lateral */
      right: 64px;
      top: 50%;
      transform: translateY(-50%);
      background-color: var(--a11y-bg-light);
      border: 1px solid var(--a11y-border-light);
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      min-width: 280px;
      max-width: 360px;
      padding: 16px;
      z-index: 101;
    }

    .a11y-menu-panel.a11y-open {
      display: block;
    }

    .a11y-menu-header {
      margin: 0 0 16px 0;
      padding: 0;
      border-bottom: 1px solid var(--a11y-border-light);
      padding-bottom: 12px;
    }

    .a11y-menu-header h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: var(--a11y-text-light);
    }

    .a11y-menu-section {
      margin-bottom: 16px;
    }

    .a11y-menu-section:last-child {
      margin-bottom: 0;
    }

    .a11y-menu-section-title {
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--a11y-primary-color);
      margin: 12px 0 8px 0;
      padding: 0;
      letter-spacing: 0.5px;
    }

    .a11y-menu-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .a11y-menu-list-item {
      margin: 8px 0;
      padding: 0;
    }

    .a11y-menu-button {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid var(--a11y-border-light);
      border-radius: 4px;
      background-color: #f8f8f8;
      color: var(--a11y-text-light);
      font-size: 14px;
      font-family: var(--a11y-font-family);
      text-align: left;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .a11y-menu-button:hover {
      background-color: #e9e9e9;
      border-color: var(--a11y-primary-color);
    }

    .a11y-menu-button:focus-visible {
      outline: 2px solid var(--a11y-focus-color);
      outline-offset: -2px;
    }

    .a11y-checkbox-container {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      padding: 8px;
      border-radius: 4px;
      border: 1px solid var(--a11y-border-light);
      background-color: #f8f8f8;
      cursor: pointer;
    }

    .a11y-checkbox-container:hover {
      background-color: #e9e9e9;
    }

    .a11y-checkbox-container input[type="checkbox"] {
      width: 18px;
      height: 18px;
      cursor: pointer;
      accent-color: var(--a11y-primary-color);
    }

    .a11y-checkbox-label {
      flex: 1;
      user-select: none;
      font-size: 14px;
      color: var(--a11y-text-light);
    }

    .a11y-button-group {
      display: flex;
      gap: 4px;
    }

    .a11y-button-group .a11y-menu-button {
      flex: 1;
      padding: 8px;
      font-size: 13px;
    }

    /* Tema Escuro */
    :host-context(html.a11y-dark) .a11y-menu-panel {
      background-color: var(--a11y-bg-dark);
      border-color: var(--a11y-border-dark);
      color: var(--a11y-text-dark);
    }

    :host-context(html.a11y-dark) .a11y-menu-header {
      border-bottom-color: var(--a11y-border-dark);
    }

    :host-context(html.a11y-dark) .a11y-menu-header h2 {
      color: var(--a11y-text-dark);
    }

    :host-context(html.a11y-dark) .a11y-menu-button {
      background-color: #2d2d2d;
      border-color: var(--a11y-border-dark);
      color: var(--a11y-text-dark);
    }

    :host-context(html.a11y-dark) .a11y-menu-button:hover {
      background-color: #3a3a3a;
    }

    :host-context(html.a11y-dark) .a11y-checkbox-container {
      background-color: #2d2d2d;
      border-color: var(--a11y-border-dark);
      color: var(--a11y-text-dark);
    }

    :host-context(html.a11y-dark) .a11y-checkbox-container:hover {
      background-color: #3a3a3a;
    }

    /* Tema Alto Contraste */
    :host-context(html.a11y-high-contrast) .a11y-menu-toggle {
      background-color: #000000;
      color: #ffff00;
      border: 3px solid #ffff00;
    }

    :host-context(html.a11y-low-saturation) .a11y-menu-panel,
    :host-context(html.a11y-low-saturation) .a11y-menu-button,
    :host-context(html.a11y-low-saturation) .a11y-checkbox-container {
      filter: saturate(0.4);
    }

    :host-context(html.a11y-open-dyslexic) .a11y-menu-panel,
    :host-context(html.a11y-open-dyslexic) .a11y-menu-button,
    :host-context(html.a11y-open-dyslexic) .a11y-checkbox-container,
    :host-context(html.a11y-open-dyslexic) .a11y-checkbox-label,
    :host-context(html.a11y-open-dyslexic) .a11y-menu-header h2,
    :host-context(html.a11y-open-dyslexic) .a11y-menu-section-title {
      font-family: 'OpenDyslexic', Arial, sans-serif;
      letter-spacing: 0.05em;
      word-spacing: 0.12em;
    }

    .a11y-magnifier {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 999998;
      display: none;
      background: transparent;
    }

    .a11y-magnifier__window {
      position: absolute;
      width: min(72vw, 520px);
      max-height: min(72vh, 420px);
      border: 3px solid rgba(255, 255, 255, 0.95);
      border-radius: 18px;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
      background: rgba(0, 0, 0, 0.95);
      overflow: hidden;
      color: #111;
      padding: 0;
      pointer-events: auto;
      transform: translate(-50%, -50%);
    }

    .a11y-magnifier__hole {
      width: 100%;
      height: 100%;
      min-height: 220px;
      background: rgba(0, 0, 0, 0.98);
      border: 3px solid rgba(255, 255, 255, 0.2);
      border-radius: 14px;
      box-sizing: border-box;
      position: relative;
    }

    .a11y-magnifier__hole::before {
      content: '';
      position: absolute;
      inset: 18px;
      border: 2px solid rgba(255, 255, 255, 0.16);
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.02);
    }

    :host(.a11y-high-contrast) .a11y-menu-panel {
      background-color: #ffff00;
      border: 3px solid #000000;
      color: #000000;
    }

    :host-context(html.a11y-high-contrast) .a11y-menu-panel {
      background-color: #ffff00;
      border: 3px solid #000000;
      color: #000000;
    }

    :host-context(html.a11y-high-contrast) .a11y-menu-button {
      background-color: #ffff00;
      border: 2px solid #000000;
      color: #000000;
    }

    :host-context(html.a11y-high-contrast) .a11y-menu-button:hover {
      background-color: #0000ff;
      color: #ffff00;
    }

    /* Responsividade */
    @media (max-width: 768px) {
      /* Em telas pequenas, reposicionar para canto inferior direito como botão flutuante */
      .a11y-menu-container {
        top: auto;
        right: 12px;
        bottom: 12px;
        transform: none;
        flex-direction: row;
      }

      .a11y-menu-panel {
        right: 12px;
        top: auto;
        bottom: 64px;
        transform: none;
        min-width: 240px;
        max-width: 320px;
      }
    }

    /* Respeita prefers-reduced-motion */
    @media (prefers-reduced-motion: reduce) {
      * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `;

  /**
   * Registra atalhos de teclado globais para abrir/fechar o menu.
   */
  function registerKeyboardShortcuts() {
    KeyboardNavigation.registerShortcut(48, true, false, () => {
      const toggle = shadowRoot && shadowRoot.querySelector('#a11y-toggle');
      const panel = shadowRoot && shadowRoot.querySelector('#a11y-panel');

      if (!toggle || !panel) return;

      const isOpen = panel.classList.toggle('a11y-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      KeyboardNavigation[isOpen ? 'openMenu' : 'closeMenu']();
    });
  }

  /**
   * Inicializa o menu
   * Cria Shadow DOM, injeta HTML/CSS, configura event listeners
   */
  function init() {
    if (isInitialized) {
      console.warn('Menu de Acessibilidade já foi inicializado');
      return;
    }

    try {
      // 1. Criar container
      container = document.createElement('div');
      document.body.appendChild(container);

      // 2. Criar Shadow DOM (isola CSS e evita conflitos)
      shadowRoot = container.attachShadow({ mode: 'open' });

      // 3. Injetar HTML
      shadowRoot.innerHTML = MENU_TEMPLATE;

      // 4. Injetar CSS consolidado
      const styleEl = shadowRoot.querySelector('#a11y-styles');
      styleEl.textContent = CONSOLIDATED_CSS;

      // 5. Inicializar Helper de Leitor de Tela
      ScreenReaderHelper.init();

      // 5.1. Injetar estilos globais de acessibilidade
      injectGlobalAccessibilityStyles();

      // 6. Restaurar preferências salvas
      restorePreferences();

      // 7. Configurar event listeners
      setupEventListeners();

      // 8. Configurar navegação por teclado
      const toggleBtn = shadowRoot.querySelector('#a11y-toggle');
      const panel = shadowRoot.querySelector('#a11y-panel');
      KeyboardNavigation.init(toggleBtn, panel);

      // 9. Registrar atalhos de teclado
      registerKeyboardShortcuts();

      isInitialized = true;
      console.log('✅ Menu de Acessibilidade inicializado com sucesso');
      ScreenReaderHelper.announce('Menu de Acessibilidade carregado. Pressione Alt+0 para abrir o menu de opções de acessibilidade.');
    } catch (error) {
      console.error('Erro ao inicializar Menu de Acessibilidade:', error);
    }
  }

  /**
   * Configura event listeners para botões e checkboxes
   */
  function setupEventListeners() {
    const toggle = shadowRoot.querySelector('#a11y-toggle');
    const panel = shadowRoot.querySelector('#a11y-panel');

    // Toggle para abrir/fechar menu
    toggle.addEventListener('click', () => {
      const isOpen = panel.classList.toggle('a11y-open');
      toggle.setAttribute('aria-expanded', isOpen);
      KeyboardNavigation[isOpen ? 'openMenu' : 'closeMenu']();
    });

    // Fechar menu com ESC (já tratado em KeyboardNavigation)
    // Fechar ao clicar fora do menu
    document.addEventListener('click', (e) => {
      if (!shadowRoot.host.contains(e.target)) {
        panel.classList.remove('a11y-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Fonte: Aumentar
    shadowRoot.querySelector('#a11y-font-plus').addEventListener('click', () => {
      changeFontSize(1.1);
    });

    // Fonte: Diminuir
    shadowRoot.querySelector('#a11y-font-minus').addEventListener('click', () => {
      changeFontSize(0.9);
    });

    // Fonte: Reset
    shadowRoot.querySelector('#a11y-font-reset').addEventListener('click', () => {
      document.documentElement.style.fontSize = '16px';
      PreferencesManager.save('fontSize', 100);
      ScreenReaderHelper.announce('Tamanho de fonte resetado para padrão');
    });

    // Modo Escuro
    shadowRoot.querySelector('#a11y-dark-mode').addEventListener('change', (e) => {
      if (e.target.checked) {
        ThemeManager.enableDark();
        ScreenReaderHelper.announce('Modo escuro ativado');
      } else {
        ThemeManager.disableDark();
        ScreenReaderHelper.announce('Modo claro ativado');
      }
    });

    // Alto Contraste
    shadowRoot.querySelector('#a11y-high-contrast').addEventListener('change', (e) => {
      if (e.target.checked) {
        ThemeManager.enableContrast();
        ScreenReaderHelper.announce('Alto contraste ativado');
      } else {
        ThemeManager.disableContrast();
        ScreenReaderHelper.announce('Alto contraste desativado');
      }
    });

    // Baixa Saturação
    shadowRoot.querySelector('#a11y-low-saturation').addEventListener('change', (e) => {
      PreferencesManager.save('lowSaturation', e.target.checked);
      if (e.target.checked) {
        document.documentElement.classList.add('a11y-low-saturation');
        ScreenReaderHelper.announce('Baixa saturação ativada');
      } else {
        document.documentElement.classList.remove('a11y-low-saturation');
        ScreenReaderHelper.announce('Baixa saturação desativada');
      }
    });

    // Fonte Disléxica
    shadowRoot.querySelector('#a11y-open-dyslexic').addEventListener('change', (e) => {
      PreferencesManager.save('openDyslexic', e.target.checked);
      if (e.target.checked) {
        document.documentElement.classList.add('a11y-open-dyslexic');
        ScreenReaderHelper.announce('Fonte disléxica ativada');
      } else {
        document.documentElement.classList.remove('a11y-open-dyslexic');
        ScreenReaderHelper.announce('Fonte disléxica desativada');
      }
    });

    // Espaçamento
    shadowRoot.querySelector('#a11y-line-spacing').addEventListener('change', (e) => {
      if (e.target.checked) {
        applyLineSpacing();
        ScreenReaderHelper.announce('Espaçamento aumentado');
      } else {
        removeLineSpacing();
        ScreenReaderHelper.announce('Espaçamento resetado');
      }
    });

    // Redução de Movimentos
    shadowRoot.querySelector('#a11y-reduced-motion').addEventListener('change', (e) => {
      PreferencesManager.save('reducedMotion', e.target.checked);
      if (e.target.checked) {
        ScreenReaderHelper.announce('Movimentos reduzidos');
      } else {
        ScreenReaderHelper.announce('Movimentos normais');
      }
    });

    // Máscara de leitura
    shadowRoot.querySelector('#a11y-magnifier').addEventListener('click', () => {
      const enabled = toggleMagnifier();
      PreferencesManager.save('screenMagnifier', enabled);
      ScreenReaderHelper.announce(enabled ? 'Máscara de leitura ativada' : 'Máscara de leitura desativada');
    });

    // VLibras
    shadowRoot.querySelector('#a11y-vlibras').addEventListener('click', () => {
      LibrasIntegration.toggle();
    });

    // Reset todas preferências
    shadowRoot.querySelector('#a11y-reset').addEventListener('click', () => {
      if (confirm('Deseja resetar todas as preferências de acessibilidade?')) {
        PreferencesManager.reset();
        location.reload();
      }
    });
  }

  /**
   * Muda o tamanho da fonte
   * @param {number} factor - Fator multiplicador (1.1 para aumentar, 0.9 para diminuir)
   */
  function changeFontSize(factor) {
    const currentSize = parseFloat(document.documentElement.style.fontSize || '16px');
    const newSize = Math.min(Math.max(currentSize * factor, 12), 32); // Min 12px, Max 32px
    document.documentElement.style.fontSize = newSize + 'px';
    PreferencesManager.save('fontSize', (newSize / 16) * 100);
    ScreenReaderHelper.announce(`Tamanho de fonte: ${Math.round(newSize)}px`);
  }

  /**
   * Aplica espaçamento entre linhas e letras (WCAG 1.4.12)
   */
  function applyLineSpacing() {
    const style = document.createElement('style');
    style.id = 'a11y-line-spacing-style';
    style.textContent = `
      body, body * {
        line-height: 1.5 !important;
        letter-spacing: 0.12em !important;
        word-spacing: 0.16em !important;
      }
    `;
    document.head.appendChild(style);
    PreferencesManager.save('lineSpacing', true);
  }

  /**
   * Remove espaçamento aplicado
   */
  function removeLineSpacing() {
    const style = document.querySelector('#a11y-line-spacing-style');
    if (style) style.remove();
    PreferencesManager.save('lineSpacing', false);
  }

  /**
   * Cria e retorna a máscara de leitura
   */
  function createMagnifier() {
    let magnifier = shadowRoot && shadowRoot.querySelector('.a11y-magnifier');
    if (magnifier) return magnifier;

    magnifier = document.createElement('div');
    magnifier.className = 'a11y-magnifier';
    magnifier.setAttribute('aria-hidden', 'true');

    const windowBox = document.createElement('div');
    windowBox.className = 'a11y-magnifier__window';

    const hole = document.createElement('div');
    hole.className = 'a11y-magnifier__hole';
    windowBox.appendChild(hole);

    magnifier.appendChild(windowBox);
    shadowRoot.appendChild(magnifier);
    return magnifier;
  }

  /**
   * Atualiza a posição do pop-up de leitura conforme o cursor.
   */
  function updateMagnifierPosition(event) {
    const magnifier = shadowRoot && shadowRoot.querySelector('.a11y-magnifier');
    const windowBox = magnifier && magnifier.querySelector('.a11y-magnifier__window');

    if (!magnifier || !windowBox) return;

    magnifier.style.display = 'block';
    windowBox.style.left = `${event.clientX}px`;
    windowBox.style.top = `${event.clientY}px`;
  }

  /**
   * Ativa a máscara de leitura
   */
  function enableMagnifier() {
    const magnifier = createMagnifier();
    magnifier.style.display = 'block';
    document.addEventListener('mousemove', updateMagnifierPosition);
    document.documentElement.classList.add('a11y-screen-magnifier');
    return true;
  }

  /**
   * Desativa a máscara de leitura
   */
  function disableMagnifier() {
    const magnifier = shadowRoot && shadowRoot.querySelector('.a11y-magnifier');
    if (magnifier) {
      magnifier.style.display = 'none';
    }
    document.removeEventListener('mousemove', updateMagnifierPosition);
    document.documentElement.classList.remove('a11y-screen-magnifier');
    return false;
  }

  /**
   * Alterna a máscara de leitura
   * @returns {boolean} true se ativada
   */
  function toggleMagnifier() {
    const magnifier = createMagnifier();
    const isActive = magnifier.style.display !== 'block';

    if (isActive) {
      enableMagnifier();
    } else {
      disableMagnifier();
    }

    return isActive;
  }

  /**
   * Injeta estilos globais para os recursos de acessibilidade do site
   */
  function injectGlobalAccessibilityStyles() {
    if (document.getElementById('a11y-global-style')) return;

    const style = document.createElement('style');
    style.id = 'a11y-global-style';
    style.textContent = `
      @import url('https://cdnjs.cloudflare.com/ajax/libs/open-dyslexic/0.0.1/OpenDyslexic.css');

      html.a11y-dark, html.a11y-dark body {
        background-color: #121212 !important;
        color: #f5f5f5 !important;
      }

      html.a11y-dark body * {
        background-color: transparent !important;
        color: inherit !important;
        border-color: #666 !important;
      }

      html.a11y-high-contrast, html.a11y-high-contrast body {
        background-color: #000000 !important;
        color: #ffffff !important;
      }

      html.a11y-high-contrast body * {
        background-color: transparent !important;
        color: inherit !important;
        border-color: #ffffff !important;
      }

      html.a11y-low-saturation {
        filter: saturate(0.4) !important;
      }

      html.a11y-open-dyslexic, html.a11y-open-dyslexic body, html.a11y-open-dyslexic body * {
        font-family: 'OpenDyslexic', Arial, sans-serif !important;
        letter-spacing: 0.05em !important;
        word-spacing: 0.12em !important;
      }

      .a11y-magnifier {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: 999998;
        display: none;
        background: transparent;
      }

      .a11y-magnifier__window {
        position: absolute;
        width: min(72vw, 520px);
        max-height: min(72vh, 420px);
        border: 3px solid rgba(255, 255, 255, 0.95);
        border-radius: 18px;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
        background: rgba(0, 0, 0, 0.95);
        overflow: hidden;
        color: #111;
        padding: 0;
        pointer-events: auto;
        transform: translate(-50%, -50%);
      }

      .a11y-magnifier__hole {
        width: 100%;
        height: 100%;
        min-height: 220px;
        background: rgba(0, 0, 0, 0.98);
        border: 3px solid rgba(255, 255, 255, 0.2);
        border-radius: 14px;
        box-sizing: border-box;
        position: relative;
      }

      .a11y-magnifier__hole::before {
        content: '';
        position: absolute;
        inset: 18px;
        border: 2px solid rgba(255, 255, 255, 0.16);
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.02);
      }

      .a11y-magnifier__window h3 {
        margin: 0 0 12px;
        font-size: 18px;
        color: #005a9c;
      }

      .a11y-magnifier__window p {
        margin: 0;
        font-size: 15px;
        line-height: 1.5;
      }
    `;

    document.head.appendChild(style);
  }

  /**
   * Restaura preferências salvas
   */
  function restorePreferences() {
    const prefs = PreferencesManager.getAll();

    // Restaurar tamanho de fonte
    if (prefs.fontSize !== 100) {
      document.documentElement.style.fontSize = (prefs.fontSize / 100) * 16 + 'px';
    }

    // Restaurar tema
    ThemeManager.restore();
    const darkModeCheckbox = shadowRoot.querySelector('#a11y-dark-mode');
    if (darkModeCheckbox) {
      darkModeCheckbox.checked = prefs.darkMode;
    }

    const contrastCheckbox = shadowRoot.querySelector('#a11y-high-contrast');
    if (contrastCheckbox) {
      contrastCheckbox.checked = prefs.highContrast;
    }

    const saturationCheckbox = shadowRoot.querySelector('#a11y-low-saturation');
    if (saturationCheckbox) {
      saturationCheckbox.checked = prefs.lowSaturation;
      if (prefs.lowSaturation) {
        document.documentElement.classList.add('a11y-low-saturation');
      }
    }

    const dyslexicCheckbox = shadowRoot.querySelector('#a11y-open-dyslexic');
    if (dyslexicCheckbox) {
      dyslexicCheckbox.checked = prefs.openDyslexic;
      if (prefs.openDyslexic) {
        document.documentElement.classList.add('a11y-open-dyslexic');
      }
    }

    if (prefs.screenMagnifier) {
      enableMagnifier();
      const magnifierButton = shadowRoot.querySelector('#a11y-magnifier');
      if (magnifierButton) {
        magnifierButton.classList.add('a11y-active');
      }
    }
  }

  /**
   * Destrói o menu e remove do DOM
   */
  function destroy() {
    if (container) {
      container.remove();
      isInitialized = false;
    }
  }

  // API Pública
  return {
    init,
    destroy,
    isInitialized: () => isInitialized,
  };
})();

// Auto-inicializar quando DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', AccessibilityMenu.init);
} else {
  AccessibilityMenu.init();
}

// Exportar para uso externo
window.AccessibilityMenu = AccessibilityMenu;

export default AccessibilityMenu;
