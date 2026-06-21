/**
 * Módulo de Integração com VLibras
 * Gerencia ativação/desativação do tradutor VLibras
 * 
 * VLibras é um software de código aberto do governo federal
 * que traduz conteúdo da web para Libras (Língua Brasileira de Sinais)
 * 
 * Conformidade WCAG:
 * - 1.2.1: Audio-only and Video-only (Prerecorded)
 * - Inclusão de surdos
 * 
 * @see https://www.vlibras.gov.br/
 */

import PreferencesManager from './preferences.js';
import ScreenReaderHelper from './screen-reader.js';

const LibrasIntegration = (function() {
  let isVLibrasActive = false;
  const VLIBRAS_SCRIPT_URL = 'https://vlibras.gov.br/app/vlibras-plugin.js';

  /**
   * Ativa o tradutor VLibras
   * Injeta script do VLibras e cria widget
   */
  function enableVLibras() {
    if (isVLibrasActive) {
      console.warn('VLibras já está ativo');
      return;
    }

    try {
      // Criar script tag dinamicamente
      const script = document.createElement('script');
      script.src = VLIBRAS_SCRIPT_URL;
      script.async = true;

      script.onload = function() {
        // Após carregar VLibras, inicializar widget
        if (window.vlibrasPluginOnLoad) {
          window.vlibrasPluginOnLoad();
        }

        // Criar container VLibras (se não existir)
        const existingVLibras = document.querySelector('[vw="true"]');
        if (!existingVLibras) {
          const vwContainer = document.createElement('div');
          vwContainer.setAttribute('vw', 'true');
          vwContainer.setAttribute('class', 'enabled');
          
          const vwAccessButton = document.createElement('div');
          vwAccessButton.setAttribute('vw-access-button', 'true');
          vwContainer.appendChild(vwAccessButton);

          const vwPluginWrapper = document.createElement('div');
          vwPluginWrapper.setAttribute('vw-plugin-wrapper', 'true');
          vwContainer.appendChild(vwPluginWrapper);

          document.body.appendChild(vwContainer);
        }

        isVLibrasActive = true;
        PreferencesManager.save('vlibrasEnabled', true);
        ScreenReaderHelper.announce('VLibras ativado. Tradutor de Libras agora disponível');
        console.log('VLibras ativado com sucesso');
      };

      script.onerror = function() {
        console.error('Erro ao carregar VLibras');
        ScreenReaderHelper.error('Erro ao carregar tradutor de Libras');
      };

      document.head.appendChild(script);
    } catch (error) {
      console.error('Erro ao ativar VLibras:', error);
      ScreenReaderHelper.error('Erro ao ativar VLibras');
    }
  }

  /**
   * Desativa VLibras
   * Remove container do DOM
   */
  function disableVLibras() {
    if (!isVLibrasActive) {
      console.warn('VLibras não está ativo');
      return;
    }

    try {
      const vwContainer = document.querySelector('[vw="true"]');
      if (vwContainer) {
        vwContainer.remove();
      }

      isVLibrasActive = false;
      PreferencesManager.save('vlibrasEnabled', false);
      ScreenReaderHelper.announce('VLibras desativado');
      console.log('VLibras desativado');
    } catch (error) {
      console.error('Erro ao desativar VLibras:', error);
    }
  }

  /**
   * Alterna VLibras on/off
   */
  function toggleVLibras() {
    if (isVLibrasActive) {
      disableVLibras();
    } else {
      enableVLibras();
    }
  }

  /**
   * Verifica se VLibras está ativo
   */
  function isEnabled() {
    return isVLibrasActive;
  }

  /**
   * Restaura estado de VLibras das preferências salvas
   */
  function restore() {
    const vlibrasEnabled = PreferencesManager.get('vlibrasEnabled');
    if (vlibrasEnabled) {
      enableVLibras();
    }
  }

  // API Pública
  return {
    enable: enableVLibras,
    disable: disableVLibras,
    toggle: toggleVLibras,
    isEnabled,
    restore,
  };
})();

export default LibrasIntegration;
