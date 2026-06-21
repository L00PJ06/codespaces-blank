# Menu de Acessibilidade Universal - Guia para Agentes de IA

**Projeto:** Iniciação Científica em Acessibilidade Web  
**Objetivo:** Desenvolver um componente de menu de acessibilidade universal, "plugável" e conformante com WCAG 2.2 (nível AA) e ABNT NBR 17225.

---

## 1. Visão Geral e Propósito

Este projeto desenvolve um **menu de acessibilidade "plugável"** (um único script auto-contido) que qualquer site possa incorporar para melhorar significativamente a experiência de usuários surdos, cegos, mudos e com outras deficiências.

### Públicos-Alvo Prioritários
- **Cegos:** Navegação 100% por teclado + leitor de tela (NVDA, JAWS, VoiceOver)
- **Surdos:** Tradução para Libras + legendas em vídeos/áudio
- **Mudos:** Todas as interações possíveis via teclado/texto
- **Baixa Visão:** Alto contraste, aumento de fonte, espaçamento
- **Mobilidade Reduzida:** Navegação por teclado, redução de movimentos

---

## 2. Arquitetura e Padrões de Projeto

### 2.1 Estrutura de Pastas (Esperado)
```
Menu-Acessibilidade/
├── src/
│   ├── accessibility-menu.js       # Núcleo do menu (Module Pattern)
│   ├── accessibility-menu.css      # Estilos isolados (BEM + CSS-in-JS)
│   ├── modules/
│   │   ├── keyboard-nav.js         # Navegação por teclado
│   │   ├── screen-reader.js        # Integração com leitores de tela
│   │   ├── libras-integration.js   # Integração com VLibras
│   │   ├── preferences.js          # Persistência (localStorage)
│   │   └── theme-manager.js        # Temas (claro/escuro/contraste)
│   └── styles/
│       ├── base.css                # Estilos base
│       ├── themes.css              # Variações de tema
│       └── animations.css          # Animações acessíveis
├── dist/
│   ├── accessibility-menu.min.js   # Build compilado
│   └── accessibility-menu.min.css  # CSS minificado
├── docs/
│   ├── ARCHITECTURE.md             # Documentação técnica detalhada
│   ├── INTEGRATION.md              # Como integrar em qualquer site
│   ├── WCAG-CHECKLIST.md           # Conformidade WCAG 2.2 AA
│   └── API.md                      # API pública do componente
├── tests/
│   ├── accessibility-tests.js      # Testes com axe, WAVE
│   ├── keyboard-nav-tests.js       # Testes de navegação por teclado
│   ├── screen-reader-tests.js      # Testes com leitores de tela
│   └── user-testing-results/       # Resultados de testes com usuários
├── examples/
│   ├── simple-site.html            # Site de exemplo simples
│   └── complex-site.html           # Site de exemplo complexo
├── package.json                    # Dependências (npm)
├── webpack.config.js               # Build configuration
├── .eslintrc.json                  # Linting rules
├── README.md                       # Documentação principal
└── CONTRIBUTING.md                 # Guia de contribuição
```

### 2.2 Padrões de Código

**Module Pattern (IIFE):** Isolamento de escopo global
```javascript
const AccessibilityMenu = (function() {
  // Private state
  let preferences = {};
  // Public API
  return {
    init: function() { /* ... */ },
    destroy: function() { /* ... */ }
  };
})();
```

**Shadow DOM:** Para isolamento de estilos (CSS não-invasivo)
```javascript
const shadow = element.attachShadow({ mode: 'open' });
shadow.appendChild(clonedTemplate);
```

**LocalStorage API:** Persistência de preferências
```javascript
localStorage.setItem('a11y-preferences', JSON.stringify(prefs));
```

**Web Components:** Possibilidade futura de componentização
```javascript
class AccessibilityMenu extends HTMLElement {
  connectedCallback() { /* ... */ }
}
customElements.define('accessibility-menu', AccessibilityMenu);
```

### 2.3 Garantir "Plugabilidade" (Sem Conflitos)

1. **Shadow DOM:** Encapsule CSS completamente
2. **Namespace único:** Prefixe todas as classes com `a11y-` ou similar
3. **Event listeners em `document`:** Evite conflitos com event bubbling
4. **CSS Reset:** Use propriedades CSS customizadas (custom properties) para herança
5. **Evitar `!important`:** Use especificidade adequada via Shadow DOM
6. **Cleanup:** Método `destroy()` para remover listeners e DOM

---

## 3. Referências Normativas e Técnicas

### 3.1 Normas e Diretrizes Obrigatórias
- **WCAG 2.2** (Web Content Accessibility Guidelines) — nível AA
  - Especificação: https://www.w3.org/TR/WCAG22/
  - Tradução PT-BR: https://www.w3.org/Translations/WCAG22-pt-BR/
- **ABNT NBR 17225** — Acessibilidade em Sítios da Web
  - Norma brasileira vigente
  - Requisitos técnicos alinhados com WCAG 2.2
  - Fornecida pelo INMETRO/ABNT

### 3.2 Especificações Técnicas
- **WAI-ARIA 1.2** — Accessible Rich Internet Applications
  - https://www.w3.org/TR/wai-aria-1.2/
  - Roles, states, properties (aria-label, aria-expanded, aria-controls, etc.)
- **HTML5 Semântico**
  - Uso correto de `<button>`, `<nav>`, `<main>`, `<dialog>`
  - Atributos como `tabindex`, `disabled`, `aria-*`

### 3.3 Ferramentas de Integração
- **VLibras** (Tradução Libras) — Gratuito, governo federal
  - https://www.vlibras.gov.br/
  - Documentação: https://www.vlibras.gov.br/doc.html
  - Código aberto (GitHub)
- **Hand Talk** (Alternativa a VLibras)
  - https://www.handtalk.me/br/
  - API proprietária com plano educacional gratuito

### 3.4 Bibliotecas e Ferramentas de Teste
- **axe DevTools** — Teste automático de acessibilidade
  - https://www.deque.com/axe/devtools/
  - Plugin para Chrome/Firefox
- **WAVE** (WebAIM) — Avaliação visual de conformidade
  - https://wave.webaim.org/
- **NVDA** — Leitor de tela gratuito (Windows/Linux)
  - https://www.nvaccess.org/
- **JAWS** — Leitor de tela (Windows, pago)
- **VoiceOver** — Leitor de tela nativo (macOS/iOS)
- **Lighthouse** — Auditoria integrada no Chrome DevTools

### 3.5 Referências Adicionais
- **W3C WAI Tutorials:** https://www.w3.org/WAI/tutorials/
- **MDN Web Docs - Accessibility:** https://developer.mozilla.org/en-US/docs/Web/Accessibility
- **Accessible Components Showcase:** https://www.smashingmagazine.com/category/accessibility/
- **Guia de Overlays (Accessibility Overlays):** https://www.w3.org/WAI/test-evaluate/involving-users/

---

## 4. Funcionalidades Essenciais (MVP - Mínimo Viável)

| # | Funcionalidade | Status | Conformidade |
|---|---|---|---|
| 1 | Ícone flutuante + painel expansível | — | WCAG 2.1.1 (Keyboard), 1.4.10 (Reflow) |
| 2 | Navegação 100% por teclado (Tab, Enter, ESC) | — | WCAG 2.1.1, 2.4.3 (Focus Order) |
| 3 | HTML semântico com ARIA (roles, labels, aria-expanded) | — | WCAG 1.3.1 (Info/Relationships), 4.1.3 (Status Messages) |
| 4 | Alto Contraste (modo 3.0:1 + texto) | — | WCAG 1.4.3 (Contrast), 1.4.11 (Non-text Contrast) |
| 5 | Aumentar/Diminuir Fonte (100%, 125%, 150%, 175%, 200%) | — | WCAG 1.4.4 (Resize Text) |
| 6 | Modo Escuro/Claro | — | WCAG 1.4.3 (Contrast), redução de fadiga ocular |
| 7 | Espaçamento entre linhas e caracteres (dislexia/baixa visão) | — | WCAG 1.4.12 (Text Spacing) |
| 8 | Redução de movimentos (prefers-reduced-motion) | — | WCAG 2.3.3 (Animation), acessibilidade para vertigem |
| 9 | Integração com VLibras (Libras) | — | WCAG 1.2.1 (Audio/Video), inclusão de surdos |
| 10 | Atalhos de teclado (Alt+1, Ctrl+1, etc.) | — | WCAG 2.1.1 (Keyboard) |
| 11 | Persistência de preferências (localStorage) | — | Experiência do usuário consistente |
| 12 | Compatibilidade com leitores de tela | — | WCAG 4.1.2 (Name/Role/Value) |

---

## 5. Conformidade WCAG 2.2 — Princípios Aplicáveis

### Perceptível (P)
- **1.1 Text Alternatives:** Ícones devem ter `aria-label`
- **1.2 Time-based Media:** Integração Libras para vídeos
- **1.3 Adaptable:** HTML semântico, suporte a zoom
- **1.4 Distinguishable:** Alto contraste ≥ 3:1 (AA) para texto; navegação clara

### Operável (O)
- **2.1 Keyboard Accessible:** Tudo acessível por teclado
- **2.4 Navigable:** Focus order lógica, atalhos claros
- **2.5 Input Modalities:** Tamanho de alvo mínimo 44×44 px

### Compreensível (C)
- **3.1 Readable:** Linguagem clara, evitar jargão técnico
- **3.2 Predictable:** Comportamento consistente do menu
- **3.3 Input Assistance:** Labels claros, indicação de erros

### Robusto (R)
- **4.1 Compatible:** Código HTML/CSS/JS válido
- **4.1.2 Name, Role, Value:** Elementos com papéis acessíveis claros
- **4.1.3 Status Messages:** Anúncios para leitores de tela

---

## 6. Roteiro de Desenvolvimento (Timeline de IC)

### **Fase 1: Pesquisa e Fundamentação** (2-3 semanas)
- [ ] Revisão bibliográfica de acessibilidade digital
- [ ] Estudo detalhado de WCAG 2.2 e ABNT NBR 17225
- [ ] Análise de overlays existentes (desvantagens/vantagens)
- [ ] Identificação de soluções similares (boas práticas)
- [ ] Entrevistas exploratórias com 3-4 usuários com deficiência
- [ ] Documentação: `docs/RESEARCH.md`

**Saída:** Relatório de pesquisa + requisitos refinados

---

### **Fase 2: Arquitetura e Prototipação** (2-3 semanas)
- [ ] Design de arquitetura técnica (modular, plugável)
- [ ] Prototipo HTML/CSS do menu (estrutura acessível)
- [ ] Implementação de navegação por teclado básica
- [ ] Setup de build (webpack/vite, eslint)
- [ ] Integração com VLibras (primeira versão)
- [ ] Documentação: `docs/ARCHITECTURE.md`

**Saída:** MVP estruturado com navegação por teclado

**Métricas:**
- Todas as teclas esperadas (Tab, Enter, Escape, Arrows) funcionam
- Zero erros de console em navegadores alvo (Chrome, Firefox, Safari)
- HTML passa em validação W3C

---

### **Fase 3: Desenvolvimento Completo** (3-4 semanas)
- [ ] Implementar todas as 12 funcionalidades essenciais
- [ ] Testes automáticos com axe/WAVE
- [ ] Compatibilidade com NVDA, JAWS, VoiceOver
- [ ] Persist preferências em localStorage
- [ ] Temas (claro/escuro/alto contraste)
- [ ] Redução de movimentos (prefers-reduced-motion)
- [ ] Integração completa com VLibras/Hand Talk
- [ ] Code review e refatoração

**Saída:** Versão 1.0 compilada e testada

**Métricas:**
- ≥ 95% conformidade com WCAG 2.2 AA (axe)
- Funciona com 3+ leitores de tela
- Zero erros de keyboard navigation
- localStorage testado em 3+ navegadores

---

### **Fase 4: Testes com Usuários** (3 semanas)
- [ ] Recrutamento de 8-12 usuários com deficiência (grupos balanceados)
- [ ] Criação de roteiro de testes (task list)
- [ ] Sessões de teste 1-on-1 (90 min cada)
- [ ] Coleta de feedback qualitativo (observação, entrevista)
- [ ] Coleta de métricas quantitativas (tempo de tarefa, erros, SUS)
- [ ] Análise de dados qualitativo/quantitativo
- [ ] Iteração baseada em feedback (bug fixes, UX improvements)
- [ ] Relatório de testes: `docs/USER_TESTING_REPORT.md`

**Saída:** Dados de testes + Versão 1.1 (melhorada)

**Métricas:**
- Taxa de conclusão de tarefas ≥ 80%
- SUS Score ≥ 70
- Tempo médio de tarefa < 2 min
- Satisfação qualitativa positiva em ≥ 70% dos usuários

---

### **Fase 5: Documentação e Análise** (2 semanas)
- [ ] Documentação técnica completa (`docs/API.md`, `docs/INTEGRATION.md`)
- [ ] Guia de contribuição e desenvolvimento (`CONTRIBUTING.md`)
- [ ] Exemplos de integração em 2+ tipos de site
- [ ] Análise de resultados e recomendações
- [ ] Preparação de apresentação para defesa
- [ ] Draft do artigo/relatório científico

**Saída:** Documentação completa + rascunho do artigo

---

### **Fase 6: Finalização e Entrega** (1 semana)
- [ ] Revisão final do código e documentação
- [ ] Deploy em repositório público (GitHub)
- [ ] Teste de integração em 5+ sites reais
- [ ] Artigo/Relatório final revisado
- [ ] Apresentação para banca de IC

**Saída:** Projeto finalizado e pronto para defesa

---

## 7. Critérios de Sucesso

### 7.1 Técnicos
- ✅ **Conformidade WCAG 2.2 AA:** Score ≥ 95% em testes automáticos (axe)
- ✅ **Compatibilidade de navegador:** Chrome, Firefox, Safari (últimas 2 versões)
- ✅ **Compatibilidade com leitores de tela:** NVDA (Windows), JAWS (Windows), VoiceOver (macOS/iOS)
- ✅ **Isolamento de CSS:** Nenhuma invasão de estilos no site hospedeiro (Shadow DOM)
- ✅ **Performance:** Carregamento < 100 ms, tamanho < 50 KB (gzipped)

### 7.2 Usabilidade
- ✅ **Acessibilidade por teclado:** 100% das funcionalidades acessíveis
- ✅ **Navegação clara:** Focus visível (outline 2px), ordem lógica
- ✅ **Taxa de sucesso de tarefas:** ≥ 80% com usuários com deficiência
- ✅ **Tempo de tarefa:** Redução de ≥ 20% comparado a site sem menu
- ✅ **Satisfação do usuário:** SUS Score ≥ 70

### 7.3 Científicos (IC)
- ✅ **Revisão bibliográfica:** Mínimo 20 fontes confiáveis
- ✅ **Amostra de testes:** Mínimo 8 usuários com deficiência (grupos diversos)
- ✅ **Dados coletados:** Quantitativos (métrica-based) + Qualitativos (observação/entrevista)
- ✅ **Análise rigorosa:** Métodos estatísticos apropriados para dados
- ✅ **Artigo publicável:** Redação clara, estrutura IMRAD (Introdução, Metodologia, Resultados, Discussão)

---

## 8. Instruções Específicas para Agentes de IA

### Ao Trabalhar com Acessibilidade
1. **Sempre verifique semântica HTML:** Use `<button>`, `<nav>`, `<main>` apropriadamente
2. **ARIA é suplemento:** Não substitua HTML semântico com `<div role="button">`
3. **Foco visível obrigatório:** Nunca remova `:focus-visible` sem alternativa
4. **Teste com leitores de tela:** Cada mudança deve ser testada com NVDA/VoiceOver
5. **Persistência é importante:** Sempre salve preferências em localStorage
6. **Redução de movimentos:** Respeite `prefers-reduced-motion` media query

### Ao Modificar Estilos
1. **Use Shadow DOM:** Para isolar CSS do site hospedeiro
2. **Custom Properties (CSS Variables):** Para temas dinâmicos
3. **Mobile-first:** Design responsivo com suporte a zoom
4. **Contraste ≥ 3:1:** Para texto em qualquer tamanho
5. **Sem `!important`:** Use especificidade correta

### Ao Fazer Commits
1. **Padrão:** `git commit -m "feat(a11y): descrição da mudança"`
   - `feat:` nova funcionalidade
   - `fix:` correção de bug
   - `test:` testes
   - `docs:` documentação
   - `refactor:` refatoração sem mudança de funcionalidade
2. **Verificar conformidade:** `npm run test:a11y` antes de commit
3. **Referenciar issue:** `git commit -m "fix(keyboard): resolve #123"`

### Ao Integrar Novas Dependências
1. **Prefira zero-dependency:** Se possível, use vanilla JS
2. **Se necessário, use pequenas libs:** < 5 KB, bem mantidas
3. **Nunca polua o global:** Use namespace (`window.A11yMenu`)
4. **Documente:** Por que essa dependência é necessária

---

## 9. Extensões Futuras (Pós-IC)

1. **IA para Descrição de Imagens**
   - Integração com APIs de visão computacional (alt-text automático)
   - Reduz esforço de webmasters

2. **Modo Leitura Simplificada**
   - Similar ao Firefox Reader View
   - Ideal para dislexia e usuários com baixa cognição

3. **Suporte a Múltiplos Idiomas**
   - Libras, ASL (American Sign Language), LSF (Langue des Signes Française)
   - Multiplica alcance global

4. **Transcrição Automática de Áudio/Vídeo**
   - Integração com APIs de transcrição (Google Speech-to-Text, AWS Transcribe)
   - Essencial para surdos

5. **Dashboard para Administradores**
   - Métricas de uso: quais funcionalidades são mais usadas
   - Feedback dos usuários coletado
   - Recomendações de melhoria para conteúdo

6. **Integração com CMS Populares**
   - Plugin para WordPress, Drupal, Joomla
   - Facilitaria adoção em massa

---

## 10. Como Usar Este Guia com Agentes

### Para Implementar uma Funcionalidade
```
/dev "Implemente a funcionalidade de contraste [referência WCAG 1.4.3, 1.4.11]"
```
Agente:
- Lê `AGENTS.md` → Entende conformidade esperada
- Consulta `docs/WCAG-CHECKLIST.md` → Requisitos específicos
- Implementa com HTML semântico + ARIA
- Testa com axe antes de commit

### Para Investigar um Bug de Acessibilidade
```
/debug "Leitores de tela não anunciam expansão do menu [issue #42]"
```
Agente:
- Verifica `aria-expanded`, `aria-controls`
- Testa com NVDA
- Referencia WAI-ARIA 1.2 docs se necessário
- Propõe fix com testes

### Para Adicionar Teste com Usuário
```
/research "Planeje sessão de teste para validar atalhos de teclado"
```
Agente:
- Consulta `docs/USER_TESTING_REPORT.md`
- Cria roteiro baseado em boas práticas
- Define métricas (taxa de sucesso, tempo)
- Prepara TCLE (Termo de Consentimento)

---

## 11. Ressources Úteis

### Executar Testes de Acessibilidade
```bash
npm run test:a11y        # Testes com axe
npm run test:wcag        # Validação WCAG 2.2
npm run test:keyboard    # Testes de navegação por teclado
npm run build            # Compilar dist/
npm run serve            # Servidor local para testes
```

### Referências Rápidas
- WCAG 2.2 Quick Reference: https://www.w3.org/WAI/WCAG22/quickref/
- ARIA Authoring Practices Guide: https://www.w3.org/WAI/ARIA/apg/
- MDN: https://developer.mozilla.org/en-US/docs/Web/Accessibility

---

## Contactos e Suporte

- **Orientador do Projeto:** [Nome/Email]
- **GitHub Repository:** [Link]
- **Issues e Discussions:** [Link]
- **WCAG Clarifications:** https://www.w3.org/WAI/
- **Comunidade Brasileira:** ACESSIBILIDADE NO BRASIL (Facebook, LinkedIn)

---

**Última atualização:** 2026-06-21  
**Versão:** 1.0
