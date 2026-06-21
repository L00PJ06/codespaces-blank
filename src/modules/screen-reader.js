/**
 * Módulo de Anúncios para Leitores de Tela
 * Gerencia comunicação com usuários que usam leitores de tela (NVDA, JAWS, VoiceOver)
 * 
 * Conformidade WCAG:
 * - 4.1.2: Name, Role, Value
 * - 4.1.3: Status Messages (aria-live)
 */

const ScreenReaderHelper = (function() {
  let announcer = null;

  /**
   * Inicializa elemento de anúncio (aria-live)
   * Deve ser chamado no início da aplicação
   */
  function init() {
    // Criar elemento announcer se não existir
    announcer = document.createElement('div');
    announcer.id = 'a11y-announcer';
    announcer.setAttribute('role', 'status');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.style.position = 'absolute';
    announcer.style.left = '-10000px';
    announcer.style.width = '1px';
    announcer.style.height = '1px';
    announcer.style.overflow = 'hidden';
    
    document.body.appendChild(announcer);
  }

  /**
   * Anuncia mensagem para leitor de tela
   * Usa aria-live="polite" para não interromper leitura atual
   * 
   * @param {string} message - Mensagem a anunciar
   * @param {boolean} atomic - Se deve anunciar toda vez (aria-atomic)
   */
  function announce(message, atomic = true) {
    if (!announcer) init();
    
    // Limpar conteúdo anterior
    announcer.textContent = '';
    
    // Ativar aria-atomic para garantir anúncio completo
    announcer.setAttribute('aria-atomic', atomic ? 'true' : 'false');
    
    // Adicionar novo conteúdo
    announcer.textContent = message;

    console.log('[a11y-announce]', message);
  }

  /**
   * Anuncia erro com urgência (aria-live="assertive")
   * @param {string} message - Mensagem de erro
   */
  function announceError(message) {
    if (!announcer) init();
    
    announcer.setAttribute('aria-live', 'assertive');
    announcer.setAttribute('role', 'alert');
    announcer.textContent = message;

    // Restaurar após anúncio
    setTimeout(() => {
      announcer.setAttribute('aria-live', 'polite');
      announcer.setAttribute('role', 'status');
    }, 1500);

    console.error('[a11y-error]', message);
  }

  /**
   * Anuncia sucesso de uma ação
   * @param {string} message - Mensagem de sucesso
   */
  function announceSuccess(message) {
    const fullMessage = `✓ Sucesso: ${message}`;
    announce(fullMessage);
  }

  /**
   * Descreve estado de um checkbox/toggle
   * @param {string} label - Nome do elemento
   * @param {boolean} isChecked - Estado
   */
  function announceToggle(label, isChecked) {
    const state = isChecked ? 'ativado' : 'desativado';
    announce(`${label} ${state}`);
  }

  /**
   * Limpa anúncios anteriores
   */
  function clear() {
    if (announcer) {
      announcer.textContent = '';
    }
  }

  // API Pública
  return {
    init,
    announce,
    error: announceError,
    success: announceSuccess,
    toggle: announceToggle,
    clear,
  };
})();

export default ScreenReaderHelper;
