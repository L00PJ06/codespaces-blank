/**
 * Módulo de Gerenciamento de Temas
 * Alterna entre temas (claro, escuro, alto contraste)
 * 
 * Conformidade WCAG:
 * - 1.4.3: Contraste (Minimum)
 * - 1.4.11: Non-text Contrast
 * - prefers-reduced-motion: Respeita preferência do usuário
 */

import PreferencesManager from './preferences.js';

const ThemeManager = (function() {
  // Estado interno
  let currentTheme = 'light';
  let highContrastMode = false;
  let darkMode = false;

  /**
   * Aplica tema ao document
   * @param {string} theme - 'light', 'dark', ou 'high-contrast'
   */
  function applyTheme(theme) {
    currentTheme = theme;
    
    // Remover classes anteriores
    document.documentElement.classList.remove('a11y-light', 'a11y-dark', 'a11y-high-contrast');
    
    // Adicionar nova classe
    document.documentElement.classList.add(`a11y-${theme}`);
    
    // Salvar preferência
    const isDark = theme === 'dark';
    const isContrast = theme === 'high-contrast';
    PreferencesManager.save('darkMode', isDark);
    PreferencesManager.save('highContrast', isContrast);
  }

  /**
   * Alterna para tema escuro
   */
  function enableDarkMode() {
    darkMode = true;
    applyTheme('dark');
  }

  /**
   * Alterna para tema claro
   */
  function disableDarkMode() {
    darkMode = false;
    applyTheme('light');
  }

  /**
   * Ativa modo alto contraste
   */
  function enableHighContrast() {
    highContrastMode = true;
    applyTheme('high-contrast');
  }

  /**
   * Desativa modo alto contraste
   */
  function disableHighContrast() {
    highContrastMode = false;
    applyTheme(darkMode ? 'dark' : 'light');
  }

  /**
   * Alterna modo alto contraste
   */
  function toggleHighContrast() {
    if (highContrastMode) {
      disableHighContrast();
    } else {
      enableHighContrast();
    }
  }

  /**
   * Alterna modo escuro
   */
  function toggleDarkMode() {
    if (darkMode) {
      disableDarkMode();
    } else {
      enableDarkMode();
    }
  }

  /**
   * Detecta preferência de modo escuro do sistema
   */
  function detectSystemPreference() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      enableDarkMode();
    } else {
      disableDarkMode();
    }
  }

  /**
   * Obtém tema atual
   */
  function getCurrentTheme() {
    return currentTheme;
  }

  /**
   * Verifica se alto contraste está ativo
   */
  function isHighContrastEnabled() {
    return highContrastMode;
  }

  /**
   * Restaura tema das preferências salvas
   */
  function restoreTheme() {
    const prefs = PreferencesManager.getAll();
    
    if (prefs.highContrast) {
      enableHighContrast();
    } else if (prefs.darkMode) {
      enableDarkMode();
    } else {
      disableDarkMode();
    }
  }

  // API Pública
  return {
    apply: applyTheme,
    enableDark: enableDarkMode,
    disableDark: disableDarkMode,
    toggleDark: toggleDarkMode,
    enableContrast: enableHighContrast,
    disableContrast: disableHighContrast,
    toggleContrast: toggleHighContrast,
    detectSystem: detectSystemPreference,
    getCurrent: getCurrentTheme,
    isContrastEnabled: isHighContrastEnabled,
    restore: restoreTheme,
  };
})();

export default ThemeManager;
