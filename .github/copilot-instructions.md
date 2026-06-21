# Instruções Copilot para Menu de Acessibilidade

## Contexto do Projeto

Este é um projeto de **iniciação científica (IC)** sobre acessibilidade digital para usuários surdos, cegos, mudos e com outras deficiências. O objetivo é desenvolver um **menu de acessibilidade universal "plugável"** conformante com **WCAG 2.2 (nível AA)** e **ABNT NBR 17225**.

**Referência principal:** [AGENTS.md](../AGENTS.md) — Leia primeiro para entender a arquitetura, timeline e critérios de sucesso.

---

## Princípios de Código

### 1. Sempre Comece com HTML Semântico
- Use `<button>`, `<nav>`, `<main>`, `<dialog>` em vez de `<div>` com ARIA
- ARIA é **suplemento**, não substituto de semântica HTML
- Exemplo correto:
  ```html
  <!-- ✅ Certo -->
  <button aria-expanded="false" aria-controls="menu">Menu</button>
  <div id="menu" role="dialog">...</div>
  
  <!-- ❌ Errado -->
  <div role="button" tabindex="0">Menu</div>
  ```

### 2. Acessibilidade por Teclado é Obrigatória
- **Tab:** Move para próximo elemento focável
- **Enter/Space:** Ativa botões
- **Setas (↑↓←→):** Navega entre opções em listas/menus
- **Escape:** Fecha painel/diálogo
- **Alt+Número:** Atalhos globais (Alt+1 = Conteúdo Principal, Alt+2 = Menu, etc.)

**Nunca remova o foco visível:**
```css
button:focus-visible {
  outline: 2px solid #005a9c;
  outline-offset: 2px;
}
```

### 3. ARIA Essencial para Este Projeto

```html
<!-- Botão com estado expandido -->
<button aria-expanded="false" aria-controls="acPanel">
  ♿ Acessibilidade
</button>

<!-- Painel de opções (diálogo) -->
<div id="acPanel" role="dialog" aria-modal="true">
  <h2>Opções de Acessibilidade</h2>
  <!-- ... -->
</div>

<!-- Para anúncios em tempo real (leitores de tela) -->
<div id="announcer" role="status" aria-live="polite" aria-atomic="true"></div>
```

### 4. Isolamento de CSS com Shadow DOM
Para garantir que o menu não interfira com estilos do site:

```javascript
const container = document.createElement('div');
const shadow = container.attachShadow({ mode: 'open' });
shadow.innerHTML = `
  <style>
    /* Seus estilos aqui - isolados */
    .menu { /* ... */ }
  </style>
  <div class="menu"><!-- ... --></div>
`;
document.body.appendChild(container);
```

### 5. Persista Preferências
Sempre salve opções do usuário:

```javascript
function savePreference(key, value) {
  let prefs = JSON.parse(localStorage.getItem('a11y-prefs') || '{}');
  prefs[key] = value;
  localStorage.setItem('a11y-prefs', JSON.stringify(prefs));
}

function getPreference(key, defaultValue) {
  let prefs = JSON.parse(localStorage.getItem('a11y-prefs') || '{}');
  return prefs[key] !== undefined ? prefs[key] : defaultValue;
}
```

### 6. Respeite `prefers-reduced-motion`
Usuários com vertigem/enxaqueca precisam de isso:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Conformidade WCAG 2.2 (Checklist Rápido)

- [ ] **1.1.1 Non-text Content:** Ícones têm `alt` ou `aria-label`
- [ ] **1.4.3 Contrast (Minimum):** Texto ≥ 4.5:1, UI ≥ 3:1
- [ ] **1.4.11 Non-text Contrast:** Bordas/separadores ≥ 3:1
- [ ] **1.4.4 Resize Text:** Funciona até 200% zoom
- [ ] **1.4.12 Text Spacing:** Suporta line-height 1.5x, letter-spacing 0.12em
- [ ] **2.1.1 Keyboard:** Tudo acessível via teclado
- [ ] **2.1.2 No Keyboard Trap:** Pode sair de qualquer elemento
- [ ] **2.4.3 Focus Order:** Ordem de foco lógica e visível
- [ ] **2.4.7 Focus Visible:** Indicador de foco claro (2px outline mínimo)
- [ ] **3.2.1 On Focus:** Menu não abre apenas com foco
- [ ] **4.1.2 Name, Role, Value:** Elementos com papéis acessíveis claros
- [ ] **4.1.3 Status Messages:** Anúncios para leitores de tela

---

## Estrutura de Commits

Use o padrão abaixo para organizar histórico:

```
git commit -m "feat(a11y-core): implementar navegação por teclado"
git commit -m "feat(libras): integrar VLibras"
git commit -m "fix(keyboard): resolver bug do focus trap"
git commit -m "test(contrast): adicionar testes de contraste WCAG"
git commit -m "docs(api): documentar métodos públicos"
git commit -m "refactor(styles): isolar CSS com Shadow DOM"
git commit -m "perf(bundle): reduzir tamanho para 45KB"
```

**Prefixos:**
- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `test:` Testes
- `docs:` Documentação
- `refactor:` Refatoração sem mudança de comportamento
- `perf:` Otimizações de performance

---

## Testes Antes de Commitar

### Testes Automáticos
```bash
# Conformidade WCAG com axe
npm run test:a11y

# Compatibilidade com leitores de tela
npm run test:screenreader

# Navegação por teclado
npm run test:keyboard

# Build e tamanho do bundle
npm run build
npm run check-bundle-size
```

### Testes Manuais
1. **Abra com Chrome + axe DevTools** → Zero erros
2. **Teste com NVDA** (Windows) ou **VoiceOver** (macOS)
   - Menu abre/fecha corretamente
   - Opções anunciadas corretamente
   - Preferências persistem
3. **Teclado:**
   - Tab move pelo menu
   - Enter ativa botões
   - Escape fecha
   - Nenhum focus trap
4. **Visuais:**
   - Foco visível em tudo focável
   - Contraste ≥ 4.5:1 para texto
   - Funciona em 200% zoom
   - Modo escuro/claro legível

---

## Ao Implementar Novas Funcionalidades

### Exemplo: "Aumentar/Diminuir Fonte"

1. **HTML Semântico:**
   ```html
   <button id="font-increase" aria-label="Aumentar tamanho da fonte">
     A+
   </button>
   ```

2. **JavaScript com Persistência:**
   ```javascript
   const fontIncreaseBtn = document.querySelector('#font-increase');
   let currentFontSize = getPreference('fontSize', 16);

   fontIncreaseBtn.addEventListener('click', () => {
     currentFontSize = Math.min(currentFontSize + 2, 32);
     document.documentElement.style.fontSize = currentFontSize + 'px';
     savePreference('fontSize', currentFontSize);
     
     // Anunciar para leitores de tela
     announceToScreenReader(`Tamanho de fonte aumentado para ${currentFontSize}px`);
   });

   // Restaurar ao carregar
   document.documentElement.style.fontSize = currentFontSize + 'px';
   ```

3. **CSS (Shadow DOM):**
   ```css
   :host {
     font-size: var(--a11y-font-size, 16px);
   }
   
   /* Respeita preferência do usuário */
   @media (prefers-reduced-motion: reduce) {
     * { transition: none !important; }
   }
   ```

4. **Testes:**
   - [ ] Funciona com teclado (Tab + Enter)
   - [ ] Anúncio para leitor de tela
   - [ ] Preferência persiste (localStorage)
   - [ ] Contraste mantido em até 32px
   - [ ] Sem layout shift abrupt (usar CSS transitions)

5. **Commit:**
   ```bash
   git add src/
   git commit -m "feat(font-size): implementar aumentar/diminuir fonte [WCAG 1.4.4]"
   ```

---

## Ao Revisar Code

Faça essas perguntas:

1. **Semântica HTML?** `<button>` em vez de `<div>`?
2. **Acessível por teclado?** Tab, Enter, Escape, Setas funcionam?
3. **Foco visível?** `:focus-visible` nunca removido?
4. **ARIA correto?** `aria-label`, `aria-expanded`, `aria-controls`?
5. **Contraste?** ≥ 4.5:1 para texto?
6. **Isolamento CSS?** Shadow DOM impedindo conflitos?
7. **Persistência?** Preferências salvas em localStorage?
8. **Testes?** axe passa, NVDA testa, teclado funciona?
9. **Commit message?** Segue padrão `type(scope): description`?

---

## Recursos Rápidos

| Recurso | Link |
|---------|------|
| WCAG 2.2 Quick Ref | https://www.w3.org/WAI/WCAG22/quickref/ |
| WAI-ARIA Guide | https://www.w3.org/WAI/ARIA/apg/ |
| MDN Accessibility | https://developer.mozilla.org/en-US/docs/Web/Accessibility |
| VLibras API | https://www.vlibras.gov.br/doc.html |
| NVDA Screen Reader | https://www.nvaccess.org/ |
| axe DevTools | https://www.deque.com/axe/devtools/ |
| WAVE (WebAIM) | https://wave.webaim.org/ |

---

## Referências Normativas

- **WCAG 2.2:** https://www.w3.org/TR/WCAG22/ (com tradução PT-BR)
- **ABNT NBR 17225:** Solicite ao INMETRO ou acesse portal ABNT
- **WAI-ARIA 1.2:** https://www.w3.org/TR/wai-aria-1.2/
- **HTML5 Spec:** https://html.spec.whatwg.org/multipage/

---

## Perguntas Frequentes

### P: Posso usar `<div>` com `role="button"`?
**R:** Não em primeiro lugar. Use `<button>`. Use ARIA apenas quando HTML semântico não for suficiente.

### P: Qual é o tamanho de font mínimo?
**R:** WCAG não define mínimo absoluto, mas 12px é comum. Teste legibilidade com usuários reais (baixa visão).

### P: Como testar com leitor de tela sem comprar JAWS?
**R:** Use NVDA (gratuito, Windows/Linux) ou VoiceOver (nativo, macOS/iOS).

### P: VLibras é obrigatório?
**R:** Para conformidade WCAG, apenas se o site tenha vídeo/áudio. Para IC, é funcionalidade essencial do projeto.

### P: Quantos usuários preciso testar?
**R:** Mínimo 8-10 para IC, grupos diversos (cego, surdo, baixa visão, etc.).

---

## Contato e Escalação

- **Dúvidas sobre WCAG?** → W3C WAI (https://www.w3.org/WAI/) ou comunidade local
- **Bugs no código?** → Abra uma issue no GitHub
- **Feedback de usuários?** → Documente em `docs/USER_TESTING_REPORT.md`

---

**Última atualização:** 2026-06-21  
**Mantenedor:** [Seu Nome]
