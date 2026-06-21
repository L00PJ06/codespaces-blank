/**
 * Módulo de Navegação por Teclado
 * Gerencia navegação com Tab, Enter, Escape, Setas
 * 
 * Conformidade WCAG:
 * - 2.1.1: Keyboard (All functionality available via keyboard)
 * - 2.1.2: No Keyboard Trap
 * - 2.4.3: Focus Order
 * - 2.4.7: Focus Visible
 */

const KeyboardNavigation = (function() {
  // Elementos focáveis no menu
  let focusableElements = [];
  let currentFocusIndex = -1;
  let isMenuOpen = false;
  let menuButton = null;
  let menuPanel = null;

  /**
   * Inicializa navegação por teclado
   * @param {HTMLElement} button - Botão que abre o menu
   * @param {HTMLElement} panel - Painel do menu
   */
  function init(button, panel) {
    menuButton = button;
    menuPanel = panel;
    
    // Event listener para Escape
    document.addEventListener('keydown', handleEscapeKey);
    
    // Event listener para Tab/Shift+Tab dentro do menu
    panel.addEventListener('keydown', handleTabKey);
    
    // Event listener para setas (navegação entre itens)
    panel.addEventListener('keydown', handleArrowKeys);
  }

  /**
   * Trata tecla Escape para fechar menu
   */
  function handleEscapeKey(event) {
    if (event.key === 'Escape' && isMenuOpen && menuPanel) {
      event.preventDefault();
      closeMenu();
    }
  }

  /**
   * Trata Tab/Shift+Tab para navegação
   */
  function handleTabKey(event) {
    if (event.key !== 'Tab') return;
    
    updateFocusableElements();
    
    if (focusableElements.length === 0) return;

    const currentElement = document.activeElement;
    let nextIndex = focusableElements.indexOf(currentElement);

    if (event.shiftKey) {
      // Shift+Tab: ir para elemento anterior
      nextIndex--;
      if (nextIndex < 0) {
        // Sair do menu (focus no botão)
        event.preventDefault();
        menuButton.focus();
      }
    } else {
      // Tab: ir para próximo elemento
      nextIndex++;
      if (nextIndex >= focusableElements.length) {
        // Voltar ao primeiro elemento (focus trap intencional)
        event.preventDefault();
        focusableElements[0].focus();
      }
    }
  }

  /**
   * Trata setas para navegação (↑↓←→)
   * Útil em menus/listas
   */
  function handleArrowKeys(event) {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      return;
    }

    updateFocusableElements();
    
    if (focusableElements.length === 0) return;

    const currentElement = document.activeElement;
    let nextIndex = focusableElements.indexOf(currentElement);

    // Setas verticais navegam entre botões
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      nextIndex++;
      if (nextIndex >= focusableElements.length) nextIndex = 0;
      focusableElements[nextIndex].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      nextIndex--;
      if (nextIndex < 0) nextIndex = focusableElements.length - 1;
      focusableElements[nextIndex].focus();
    }
  }

  /**
   * Atualiza lista de elementos focáveis no menu
   */
  function updateFocusableElements() {
    if (!menuPanel) return;
    
    focusableElements = Array.from(
      menuPanel.querySelectorAll('button, [tabindex]:not([tabindex="-1"])')
    ).filter(el => {
      return el.offsetParent !== null && !el.disabled;
    });
  }

  /**
   * Marca menu como aberto
   */
  function openMenu() {
    isMenuOpen = true;
    updateFocusableElements();
    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }
  }

  /**
   * Marca menu como fechado
   */
  function closeMenu() {
    isMenuOpen = false;
    menuButton.focus();
  }

  /**
   * Registra atalho de teclado global (Alt+, Ctrl+)
   * Exemplo: Alt+0 para abrir menu
   */
  function registerShortcut(keyCode, altKey, ctrlKey, callback) {
    document.addEventListener('keydown', (event) => {
      if (event.keyCode === keyCode && event.altKey === altKey && event.ctrlKey === ctrlKey) {
        event.preventDefault();
        callback();
      }
    });
  }

  /**
   * Verifica se menu está aberto
   */
  function isOpen() {
    return isMenuOpen;
  }

  // API Pública
  return {
    init,
    openMenu,
    closeMenu,
    isOpen,
    registerShortcut,
    updateElements: updateFocusableElements,
  };
})();

export default KeyboardNavigation;
