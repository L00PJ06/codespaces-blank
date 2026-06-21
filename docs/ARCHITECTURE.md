# Arquitetura Técnica - Menu de Acessibilidade Universal

## 1. Visão Geral de Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│  SITE HOST (Qualquer site que incorporar o menu)            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  <script src="dist/accessibility-menu.min.js"></script>     │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  accessibility-menu.js (IIFE - Module Pattern)       │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │ Shadow DOM (Isolamento CSS)                    │  │  │
│  │  │ ┌──────────────────────────────────────────┐   │  │  │
│  │  │ │ HTML Semântico                           │   │  │  │
│  │  │ │ - <nav> Menu Container                   │   │  │  │
│  │  │ │ - <button> Toggle                        │   │  │  │
│  │  │ │ - <dialog> Panel                         │   │  │  │
│  │  │ │ - ARIA: roles, labels, aria-expanded     │   │  │  │
│  │  │ └──────────────────────────────────────────┘   │  │  │
│  │  │ ┌──────────────────────────────────────────┐   │  │  │
│  │  │ │ CSS Consolidado (Temas + Animações)      │   │  │  │
│  │  │ │ - Tema Claro                             │   │  │  │
│  │  │ │ - Tema Escuro                            │   │  │  │
│  │  │ │ - Alto Contraste                         │   │  │  │
│  │  │ │ - prefers-reduced-motion                 │   │  │  │
│  │  │ └──────────────────────────────────────────┘   │  │  │
│  │  └────────────────────────────────────────────────┘  │  │
│  │                       ↓                              │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │ Módulos (Importados via ES6)                 │  │  │
│  │  ├────────────────────────────────────────────────┤  │  │
│  │  │ 1. PreferencesManager                        │  │  │
│  │  │    └─ localStorage (Persistência)            │  │  │
│  │  │                                              │  │  │
│  │  │ 2. ThemeManager                              │  │  │
│  │  │    └─ Gerencia temas e contraste            │  │  │
│  │  │                                              │  │  │
│  │  │ 3. KeyboardNavigation                        │  │  │
│  │  │    └─ Tab, Enter, Escape, Setas, Alt+keys  │  │  │
│  │  │                                              │  │  │
│  │  │ 4. ScreenReaderHelper                        │  │  │
│  │  │    └─ aria-live, anúncios para NVDA/JAWS   │  │  │
│  │  │                                              │  │  │
│  │  │ 5. LibrasIntegration                         │  │  │
│  │  │    └─ Ativa/Desativa VLibras                │  │  │
│  │  └────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  Resultado:                                                 │
│  ✅ Ícone ♿ no canto inferior direito                    │
│  ✅ Menu expansível com 12+ funcionalidades                │
│  ✅ Navegação 100% por teclado                             │
│  ✅ Anúncios para leitores de tela                         │
│  ✅ Temas dinâmicos                                         │
│  ✅ Sem conflitos de CSS com site host                     │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Padrão de Design: Module Pattern (IIFE)

Cada módulo usa o padrão Module Pattern (Immediately Invoked Function Expression) para:
- Encapsular estado privado
- Evitar poluição do global scope
- Oferecer uma API pública clara

### Exemplo: PreferencesManager
```javascript
const PreferencesManager = (function() {
  // Privado (não acessível de fora)
  const STORAGE_KEY = 'a11y-preferences-v1';
  const DEFAULT_PREFERENCES = { ... };

  // Funções privadas
  function loadPreferences() { ... }
  function savePreference(key, value) { ... }

  // API Pública (retornada no return)
  return {
    load: loadPreferences,
    save: savePreference,
    getAll: getAllPreferences,
    reset: resetPreferences,
  };
})();
```

---

## 3. Isolamento com Shadow DOM

O menu é renderizado em Shadow DOM para **garantir plugabilidade**:

```javascript
container.attachShadow({ mode: 'open' });
```

### Benefícios:
- ✅ CSS do menu **não interfere** com CSS do site
- ✅ CSS do site **não interfere** com CSS do menu
- ✅ JavaScript isolado
- ✅ Zero conflitos com bibliotecas (jQuery, Bootstrap, etc.)

### Limitação:
- Shadow DOM não herda estilos do site host
- Solução: Usar CSS custom properties se necessário futuramente

---

## 4. Estrutura de Arquivos

```
src/
├── accessibility-menu.js          # Arquivo principal (Module Pattern + IIFE)
│   ├── Importa todos os módulos
│   ├── Cria Shadow DOM
│   ├── Injecta HTML/CSS consolidados
│   ├── Inicializa event listeners
│   └── Auto-inicializa na página
│
├── modules/
│   ├── preferences.js              # Persistência (localStorage)
│   ├── theme-manager.js            # Temas (claro, escuro, contraste)
│   ├── keyboard-nav.js             # Navegação por teclado
│   ├── screen-reader.js            # Anúncios para leitores de tela
│   └── libras-integration.js       # Integração com VLibras
│
└── styles/
    ├── base.css                    # Estilos base
    ├── themes.css                  # Variações de tema
    └── animations.css              # Animações acessíveis
```

---

## 5. Fluxo de Inicialização

```
1. Script carregado na página
   ↓
2. DOMContentLoaded disparado
   ↓
3. AccessibilityMenu.init() é chamado
   ↓
4. Criar <div> container no <body>
   ↓
5. Criar Shadow DOM dentro do container
   ↓
6. Injetar HTML template
   ↓
7. Injetar CSS consolidado
   ↓
8. Inicializar ScreenReaderHelper (aria-live)
   ↓
9. Restaurar preferências do localStorage
   ↓
10. Configurar event listeners dos botões
    ↓
11. Inicializar KeyboardNavigation
    ↓
12. Registrar atalhos globais (Alt+0)
    ↓
13. ✅ Menu pronto para uso
```

---

## 6. Conformidade WCAG 2.2 AA - Mapeamento Técnico

| WCAG Critério | Implementação | Arquivo |
|---|---|---|
| 1.1.1 Non-text Content | `aria-label` em ícone ♿ | accessibility-menu.js |
| 1.3.1 Info and Relationships | HTML semântico (`<nav>`, `<button>`, `<dialog>`) | accessibility-menu.js |
| 1.4.3 Contrast Minimum | 4.5:1 texto, 3:1 UI em todos os temas | base.css, themes.css |
| 1.4.4 Resize Text | Botões aumentar/diminuir fonte até 200% | accessibility-menu.js |
| 1.4.12 Text Spacing | Checkbox espaçamento com CSS rule | accessibility-menu.js |
| 2.1.1 Keyboard | Tab, Enter, Escape, Setas, Alt+0 | keyboard-nav.js |
| 2.1.2 No Keyboard Trap | Focus sai do menu com Escape | keyboard-nav.js |
| 2.4.3 Focus Order | Ordem lógica Top→Bottom | HTML template |
| 2.4.7 Focus Visible | outline 2px sempre visível | base.css |
| 2.3.3 Animation from Interactions | Respeita prefers-reduced-motion | animations.css |
| 3.2.1 On Focus | Menu não abre ao focar (requer clique) | accessibility-menu.js |
| 3.2.3 Consistent Navigation | Menu sempre no mesmo lugar | CSS fixed positioning |
| 4.1.2 Name, Role, Value | Cada elemento tem name/role/value | accessibility-menu.js |
| 4.1.3 Status Messages | aria-live para anúncios | screen-reader.js |

---

## 7. Persistência de Preferências

Usando localStorage com chave única:

```javascript
// Armazenar
localStorage.setItem('a11y-preferences-v1', JSON.stringify({
  fontSize: 125,
  darkMode: true,
  highContrast: false,
  lineSpacing: true,
  ...
}));

// Restaurar
const prefs = JSON.parse(localStorage.getItem('a11y-preferences-v1'));
```

**Benefícios:**
- Preferências persistem entre visitas
- Sem dependência de servidor
- Offline-first
- GDPR compliant (dados do usuário locais)

---

## 8. Build Process

### Webpack Configuration
```javascript
// webpack.config.js
module.exports = {
  entry: './src/accessibility-menu.js',
  output: {
    filename: 'accessibility-menu.min.js',
    path: path.resolve(__dirname, 'dist'),
  },
  optimization: {
    minimize: true, // Minificar para < 50KB
  }
};
```

### Build Command
```bash
npm run build
```

Resultado: `dist/accessibility-menu.min.js` (minificado, gzipped)

---

## 9. Extensibilidade

### Adicionar Nova Funcionalidade

1. **Criar novo módulo** em `src/modules/`
   ```javascript
   const NewFeature = (function() {
     return {
       enable: function() { ... },
       disable: function() { ... },
     };
   })();
   ```

2. **Importar em** `accessibility-menu.js`
   ```javascript
   import NewFeature from './modules/new-feature.js';
   ```

3. **Adicionar botão ao template HTML**
   ```html
   <button id="a11y-new-feature">Nova Funcionalidade</button>
   ```

4. **Adicionar event listener**
   ```javascript
   shadowRoot.querySelector('#a11y-new-feature')
     .addEventListener('click', () => NewFeature.toggle());
   ```

---

## 10. Testabilidade

### Testes Automáticos
- **axe DevTools**: Conformidade WCAG
- **WAVE**: Validação visual
- **HTML Validator**: W3C compliance

### Testes Manuais Essenciais
1. **Teclado** (Tab, Enter, Escape, Setas)
2. **Leitor de Tela** (NVDA, VoiceOver)
3. **Visuais** (Contraste, Zoom)
4. **localStorage** (Persistência)

---

## 11. Performance

**Tamanho:**
- Não minificado: ~35 KB
- Minificado: ~12 KB
- Gzipped: ~4 KB ✅ (< 50 KB meta)

**Carregamento:**
- Não bloqueante (async)
- Shadow DOM renderizado no callback
- Event listeners delegados

---

## 12. Referências WCAG e Normas

- [WCAG 2.2 Understanding](https://www.w3.org/WAI/WCAG22/Understanding/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [ABNT NBR 17225](https://www.abnt.org.br/)
- [MDN: Shadow DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_shadow_DOM)

---

**Última atualização:** 2026-06-21  
**Versão:** 1.0.0
