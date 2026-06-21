# WCAG 2.2 Checklist para Menu de Acessibilidade

Este documento detalha cada critério WCAG 2.2 (nível AA) aplicável ao menu de acessibilidade e fornece orientações específicas para implementação.

---

## 1. Perceptível (Perceivable)

### 1.1 Text Alternatives
**1.1.1 Non-text Content (Level A)**
- [ ] Ícone do botão de toggle tem `aria-label="Opções de Acessibilidade"` ou similar
- [ ] Se usar imagem (SVG/PNG), incluir `alt=""` com descrição correspondente em `aria-label`
- [ ] Ícones internos do menu (A+, A-, contraste) têm rótulos descritivos

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html

---

### 1.2 Time-based Media
**1.2.1 Audio-only and Video-only (Prerecorded) (Level A)**
- [ ] Se houver vídeos no site, integração com VLibras está ativa
- [ ] Legendas disponíveis para todos os vídeos
- [ ] Áudio-descrição opcional para conteúdo visual complexo

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html

---

### 1.3 Adaptable
**1.3.1 Info and Relationships (Level A)**
- [x] Estructura HTML usa elementos semânticos (`<nav>`, `<button>`, `<dialog>`)
- [ ] Botões são `<button>`, não `<div role="button">`
- [ ] Menu principal é `<nav>` com `aria-label="Menu de Acessibilidade"`
- [ ] Painel é `<div role="dialog">` (ou `<dialog>` nativamente se suportado)
- [ ] Relações entre elementos usam ARIA apropriadamente:
  - `aria-expanded`: Indica se o painel está aberto
  - `aria-controls="acPanel"`: Botão controla qual painel
  - `aria-modal="true"`: Painel é modal

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html

---

### 1.4 Distinguishable
**1.4.3 Contrast (Minimum) (Level AA)**
- [ ] Texto em relação ao fundo: **≥ 4.5:1** (texto normal)
- [ ] UI Components (botões, inputs) e bordas: **≥ 3:1**
- [ ] Teste com ferramentas:
  - axe DevTools
  - WebAIM Contrast Checker
  - Color Oracle (simulador de daltonismo)

**Cores recomendadas:**
- Fundo: #FFFFFF (branco)
- Texto: #000000 (preto) → Contraste 21:1 ✅
- Botão toggle: #005A9C (azul) em branco → Contraste 6.8:1 ✅
- Alto contraste: #FFFF00 (amarelo) em preto → Contraste 19.56:1 ✅

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

---

**1.4.4 Resize Text (Level AA)**
- [x] Botões de Aumentar/Diminuir Fonte funcionam até 200% zoom
- [ ] Conteúdo não fica cortado em 200% zoom
- [ ] Layout se reflow dinamicamente (sem scroll horizontal)

**Teste:** No Chrome DevTools → Settings → Emulation → Zoom a 200%

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html

---

**1.4.5 Images of Text (Level AA)**
- [ ] Nenhuma imagem contendo texto (usar `<button>` com ícone + rótulo)
- [ ] Se necessário usar imagem, prover alternativa de texto equivalente
- [ ] Ícones SVG: escaláveis, testáveis com leitores de tela

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html

---

**1.4.10 Reflow (Level AA)**
- [ ] Menu é responsivo em telas pequenas (mobile)
- [ ] Sem scroll horizontal em até 1280×1024 (320×256 zoom)
- [ ] Layout não "quebra" em diferentes resoluções

**Teste:** ResponsiveDesignChecker, Chrome Device Emulation

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/reflow.html

---

**1.4.11 Non-text Contrast (Level AA)**
- [ ] Bordas do painel têm ≥ 3:1 de contraste com o fundo
- [ ] Botões individuais distinguíveis por cor + forma (não apenas cor)
- [ ] Separadores e linhas: ≥ 3:1

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

---

**1.4.12 Text Spacing (Level AA)**
- [ ] Menu suporta:
  - `line-height`: 1.5x (pelo menos)
  - `letter-spacing`: 0.12em (pelo menos)
  - `word-spacing`: 0.16em (pelo menos)
  - `paragraph-spacing`: 2x o tamanho da fonte
- [ ] Sem truncamento ou sobreposição de texto

**CSS para aplicar:**
```css
body {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
  padding-bottom: 2em !important;
}
```

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html

---

**1.4.13 Content on Hover or Focus (Level AA)**
- [ ] Conteúdo adicional (tooltips) aparece ao focar/hover
- [ ] Pode ser fechado com ESC
- [ ] Não obscurece outro conteúdo importante
- [ ] Persiste enquanto o mouse está sobre ele

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html

---

## 2. Operável (Operable)

### 2.1 Keyboard Accessible
**2.1.1 Keyboard (Level A)**
- [ ] **Todos os elementos focáveis com Tab:**
  - Botão toggle (pode ativar com Tab + Enter/Space)
  - Todos os botões no painel (Tab entre eles)
- [ ] **Nenhum teclado exclusivamente necessário para conteúdo não-interativo**
- [ ] Testes com NVDA:
  ```
  1. Abra o site
  2. Pressione Tab até focar o botão ♿
  3. Pressione Enter → Painel abre
  4. Tab → Move entre botões
  5. Enter → Ativa a opção
  6. Escape → Fecha o painel
  7. Tab → Retorna ao botão toggle
  ```

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html

---

**2.1.2 No Keyboard Trap (Level A)**
- [ ] Nenhum elemento "prende" o foco
- [ ] Pode sair de qualquer elemento com Tab ou Shift+Tab
- [ ] Focus trap **intencional** (dentro do painel) é aceitável se:
  - [ ] Comunicado claramente ao usuário
  - [ ] Há botão de saída (ESC)
  - [ ] ESC retorna ao botão que abriu o painel

**Teste:**
```javascript
// Verificar foco trap no painel
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') console.log('Focus pode sair?');
});
```

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html

---

**2.1.4 Character Key Shortcuts (Level A)**
- [ ] Se implementar atalhos (Alt+1, Ctrl+2):
  - [ ] Publicar documentação clara
  - [ ] Permitir desabilitar ou remapear
  - [ ] Não conflitar com atalhos do navegador/SO

**Atalhos sugeridos:**
- `Alt+0`: Menu de acessibilidade (abrir/fechar)
- `Alt+1`: Pular para conteúdo principal
- `Alt+2`: Pular para navegação do site
- `Alt+3`: Pular para campo de busca

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html

---

### 2.2 Enough Time
**2.2.1 Timing Adjustable (Level A)**
- [ ] Nenhuma funcionalidade com limite de tempo rigoroso
- [ ] Se aplicável (ex: salvar preferências), permitir extensão

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html

---

### 2.3 Seizures and Physical Reactions
**2.3.3 Animation from Interactions (Level AA)**
- [ ] Animações devem respeitar `prefers-reduced-motion`
- [ ] Sem piscadas ou flashes > 3 por segundo
- [ ] Avisos sobre conteúdo potencialmente perigoso

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html

---

### 2.4 Navigable
**2.4.1 Bypass Blocks (Level A)**
- [ ] Dentro do menu, primeiro item focável é útil (não pulável)
- [ ] Menu de acessibilidade em si é "bypass block" – permite pular para conteúdo
- [ ] "Pular para conteúdo principal" funciona com Tab inicial

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html

---

**2.4.3 Focus Order (Level A)**
- [ ] Ordem de foco é **lógica e significativa**
  - [ ] Tab move de botão para botão no menu (de cima para baixo, left to right)
  - [ ] Escape fecha, retorna ao botão toggle
  - [ ] Focus não salta aleatoriamente
- [ ] Codificar ordem com `tabindex` **apenas se necessário**:
  ```html
  <!-- ❌ Evitar -->
  <button tabindex="5">...</button>
  <button tabindex="3">...</button>
  
  <!-- ✅ Preferir (ordem natural do DOM) -->
  <button>...</button>
  <button>...</button>
  ```

**Teste com Firefox:**
1. F7 → Ativa "Caret Browsing"
2. Pressione setas → navega por foco

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html

---

**2.4.7 Focus Visible (Level AA)**
- [ ] **Indicador de foco sempre visível**
- [ ] Mínimo 2px outline em cor de contraste ≥ 3:1
- [ ] Nunca remova com `outline: none` sem alternativa

```css
/* ✅ Correto */
button:focus-visible {
  outline: 2px solid #005a9c;
  outline-offset: 2px;
}

/* ❌ Errado - não remova sem alternativa */
button:focus {
  outline: none; /* Nunca */
}
```

**Teste:**
- Abra site com Chrome DevTools
- Pressione Tab
- Veja o foco azul/visível em cada botão

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html

---

**2.5.5 Target Size (Level AAA - Recomendado)**
- [ ] Botões/elementos focáveis: **≥ 44×44 pixels** (recomendado)
- [ ] Botão toggle: 50×50 px ✅
- [ ] Botões do painel: ≥ 44 px height ✅

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/target-size.html

---

## 3. Compreensível (Understandable)

### 3.1 Readable
**3.1.1 Language of Page (Level A)**
- [ ] `<html lang="pt-BR">` definido corretamente
- [ ] Leitores de tela pronunciam em português

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html

---

**3.1.2 Language of Parts (Level AA)**
- [ ] Se houver texto em outra língua, marcar com `lang`:
  ```html
  <p>Este é um texto em <span lang="en">English</span>.</p>
  ```
- [ ] VLibras integrada pode ter seções em inglês se necessário

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html

---

### 3.2 Predictable
**3.2.1 On Focus (Level A)**
- [ ] Focar um botão **não** abre o menu automaticamente
- [ ] Deve exigir clique/Enter para abrir
- [ ] Sem comportamentos "surpresa" ou automáticos

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html

---

**3.2.2 On Input (Level A)**
- [ ] Ao aumentar/diminuir fonte, página **não** recarrega
- [ ] Ao ativar alto contraste, página **não** recarrega
- [ ] Mudanças são **locais** (localStorage, não servidor)

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/on-input.html

---

**3.2.3 Consistent Navigation (Level AA)**
- [ ] Menu está sempre no **mesmo lugar** (canto inferior direito)
- [ ] Funciona da mesma forma em **todas as páginas do site**
- [ ] Botões internos estão sempre na mesma ordem

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html

---

**3.2.4 Consistent Identification (Level AA)**
- [ ] Ícone ♿ é sempre usado para acessibilidade
- [ ] Botões têm rótulos claros e consistentes:
  - "Aumentar Fonte" (sempre esse texto, nunca "A+")
  - "Alto Contraste" (sempre assim, nunca "Contraste")
- [ ] Nenhuma ambiguidade

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html

---

### 3.3 Input Assistance
**3.3.1 Error Identification (Level A)**
- [ ] Se houver validação (ex: campo de entrada), erros são **claros**
- [ ] Mensagens de erro são anunciadas para leitores de tela

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html

---

**3.3.3 Error Suggestion (Level AA)**
- [ ] Se função falha (ex: localStorage indisponível), sugerir alternativa

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html

---

**3.3.4 Error Prevention (Level AA)**
- [ ] Confirmação antes de ações críticas
- [ ] Ex: "Tem certeza que deseja resetar todas as preferências?"

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html

---

## 4. Robusto (Robust)

### 4.1 Compatible
**4.1.1 Parsing (Level A)**
- [ ] HTML é válido (W3C Validator):
  ```bash
  curl -H "Content-Type: text/html; charset=utf-8" --data-binary @main.html https://validator.w3.org/nu/
  ```
- [ ] Sem atributos duplicados
- [ ] Nesting correto (tags fechadas)

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/parsing.html

---

**4.1.2 Name, Role, Value (Level A)**
- [ ] Cada elemento interativo tem:
  - **Name (Nome):** `aria-label`, `<label>`, ou conteúdo
  - **Role (Papel):** `<button>`, `<nav>`, `role="dialog"`, etc.
  - **Value (Valor):** `aria-expanded="false"`, `aria-checked="true"`, etc.

**Checklist por elemento:**

| Elemento | Name | Role | Value |
|---|---|---|---|
| Botão toggle | `aria-label="Opções de Acessibilidade"` | `<button>` | `aria-expanded` |
| Painel | (implícito) | `role="dialog"` ou `<dialog>` | N/A |
| Botão aumentar fonte | "Aumentar Fonte" (texto ou `aria-label`) | `<button>` | N/A |
| Checkbox contraste | "Alto Contraste" | `<input type="checkbox">` | `checked` |

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html

---

**4.1.3 Status Messages (Level AA)**
- [ ] Ações do usuário são **anunciadas** para leitores de tela
- [ ] Use `role="status"` + `aria-live="polite"`:

```html
<!-- Anúncio -->
<div id="announcer" role="status" aria-live="polite" aria-atomic="true"></div>

<!-- JavaScript -->
document.getElementById('announcer').textContent = 'Fonte aumentada para 18px';
```

**Anúncios necessários:**
- "Alto contraste ativado"
- "Fonte aumentada para 18px"
- "VLibras ativado"
- "Modo escuro ativado"
- "Preferências salvas"

**Referência:** https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

---

## Resumo de Testes

### Testes Automáticos
```bash
# 1. axe DevTools (Chrome)
# 2. WAVE (wave.webaim.org)
# 3. Lighthouse (Chrome DevTools → Lighthouse → Accessibility)
# 4. HTML5 Validator (validator.w3.org)
```

### Testes Manuais (Essenciais)
1. **Teclado:**
   - Tab entre elementos
   - Enter para ativar
   - Escape para fechar
   - Sem focus trap

2. **Leitor de Tela:**
   - NVDA (Windows): Pressionar Insert+R
   - VoiceOver (macOS): Cmd+F5
   - Verificar anúncios e navegação

3. **Visuais:**
   - Foco visível (outline 2px)
   - Contraste ≥ 4.5:1
   - Zoom 200% sem truncamento
   - Alto contraste legível

4. **Funcionalidades:**
   - localStorage persiste preferências
   - Alto contraste comuta
   - Fonte aumenta/diminui
   - VLibras carrega

---

## Referências Finais

- [WCAG 2.2 Specification](https://www.w3.org/TR/WCAG22/)
- [WCAG 2.2 Understanding](https://www.w3.org/WAI/WCAG22/Understanding/)
- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [WAI-ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)
- [ABNT NBR 17225](https://www.abnt.org.br/)

---

**Última atualização:** 2026-06-21  
**Versão:** 1.0
