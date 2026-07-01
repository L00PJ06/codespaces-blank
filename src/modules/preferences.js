/**
 * Módulo de Persistência de Preferências
 * Gerencia armazenamento de preferências do usuário em localStorage
 * 
 * Conformidade WCAG: Experiência consistente do usuário
 */

const PreferencesManager = (function() {
  const STORAGE_KEY = 'a11y-preferences-v1';
  
  // Preferências padrão
  const DEFAULT_PREFERENCES = {
    fontSize: 100,           // Percentual (100 = 16px, 150 = 24px)
    lineSpacing: 1.5,        // 1, 1.5, 2
    letterSpacing: 0,        // 0, 0.05em, 0.1em, 0.2em
    highContrast: false,     // boolean
    darkMode: false,         // boolean
    lowSaturation: false,    // boolean
    openDyslexic: false,     // boolean
    screenMagnifier: false,  // boolean
    reducedMotion: false,    // boolean
    vlibrasEnabled: false,   // boolean
    screenReaderMode: false, // boolean (ativa anúncios mais verbosos)
  };

  /**
   * Carrega preferências do localStorage
   * @returns {Object} Preferências salvas ou padrão
   */
  function loadPreferences() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Mesclar com defaults para novas opções
        return { ...DEFAULT_PREFERENCES, ...parsed };
      }
    } catch (error) {
      console.warn('Erro ao carregar preferências:', error);
    }
    return { ...DEFAULT_PREFERENCES };
  }

  /**
   * Salva preferência individual
   * @param {string} key - Chave da preferência
   * @param {*} value - Valor da preferência
   */
  function savePreference(key, value) {
    try {
      const prefs = loadPreferences();
      prefs[key] = value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      return true;
    } catch (error) {
      console.error('Erro ao salvar preferência:', error);
      return false;
    }
  }

  /**
   * Obtém uma preferência específica
   * @param {string} key - Chave da preferência
   * @returns {*} Valor da preferência
   */
  function getPreference(key) {
    const prefs = loadPreferences();
    return prefs[key];
  }

  /**
   * Salva múltiplas preferências de uma vez
   * @param {Object} prefsObject - Objeto com preferências
   */
  function savePreferences(prefsObject) {
    try {
      let prefs = loadPreferences();
      prefs = { ...prefs, ...prefsObject };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      return true;
    } catch (error) {
      console.error('Erro ao salvar preferências:', error);
      return false;
    }
  }

  /**
   * Reseta todas as preferências para padrão
   */
  function resetPreferences() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Erro ao resetar preferências:', error);
      return false;
    }
  }

  /**
   * Obtém todas as preferências
   * @returns {Object} Todas as preferências
   */
  function getAllPreferences() {
    return loadPreferences();
  }

  // API Pública
  return {
    load: loadPreferences,
    save: savePreference,
    saveAll: savePreferences,
    get: getPreference,
    reset: resetPreferences,
    getAll: getAllPreferences,
    DEFAULTS: DEFAULT_PREFERENCES,
  };
})();

export default PreferencesManager;
