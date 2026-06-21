# Guia de Contribuição

Obrigado por considerar contribuir para este projeto de acessibilidade! Este guia ajudará você a entender como contribuir de forma eficaz e mantendo altos padrões de qualidade.

---

## 📋 Princípios Fundamentais

Este projeto é sobre **acessibilidade inclusiva**. Todos os contribuintes devem:

1. **Priorizar usuários com deficiência** — Toda mudança deve ser testada com eles
2. **Seguir WCAG 2.2 AA rigorosamente** — Conformidade não é opcional
3. **Documentar decisões** — Por que cada mudança foi feita
4. **Testar manualmente** — Testes automáticos são insuficientes
5. **Respeitar a pesquisa científica** — Este é um projeto de IC

---

## 🚀 Como Contribuir

### Configuração Inicial

1. **Fork o repositório**
   ```bash
   git clone https://github.com/SEU-USUARIO/Menu-Acessibilidade.git
   cd Menu-Acessibilidade
   git remote add upstream https://github.com/L00PJ06/Menu-Acessibilidade.git
   ```

2. **Instalar dependências**
   ```bash
   npm install
   ```

3. **Criar branch**
   ```bash
   git checkout -b feature/sua-funcionalidade
   ```

### Desenvolvimento

1. **Leia os guias:**
   - [AGENTS.md](./AGENTS.md) — Entender a arquitetura
   - [.github/copilot-instructions.md](./.github/copilot-instructions.md) — Padrões de código
   - [docs/WCAG-CHECKLIST.md](./docs/WCAG-CHECKLIST.md) — Conformidade WCAG

2. **Implemente a funcionalidade:**
   - Comece com HTML semântico
   - Adicione JavaScript
   - Estilize com CSS (isolado em Shadow DOM)
   - Teste com leitores de tela

3. **Testes obrigatórios:**
   ```bash
   # Rodar testes automáticos
   npm run test:a11y
   npm run test:keyboard
   npm run test:screenreader
   
   # Build
   npm run build
   npm run check-bundle-size
   ```

4. **Testes manuais (essenciais):**
   - [ ] Testar com Chrome + axe DevTools (zero erros)
   - [ ] Testar com NVDA (Windows) ou VoiceOver (macOS)
   - [ ] Testar navegação por teclado:
     - Tab/Shift+Tab
     - Enter/Space
     - Escape
     - Setas (se menu é lista)
   - [ ] Testar visuais:
     - Foco visível
     - Contraste ≥ 4.5:1
     - Zoom 200%
     - Alto contraste

### Commit e Push

1. **Padrão de commit:**
   ```bash
   git add .
   git commit -m "type(scope): descrição"
   ```

   **Tipos:**
   - `feat:` Nova funcionalidade
   - `fix:` Correção de bug
   - `test:` Testes
   - `docs:` Documentação
   - `refactor:` Refatoração
   - `perf:` Otimização

   **Exemplos:**
   ```bash
   git commit -m "feat(keyboard): implementar navegação por setas no menu"
   git commit -m "fix(aria): corrigir aria-expanded não atualizar"
   git commit -m "test(wcag): adicionar testes de contraste WCAG 1.4.3"
   git commit -m "docs(integration): atualizar guia de integração"
   ```

2. **Push para seu fork:**
   ```bash
   git push origin feature/sua-funcionalidade
   ```

3. **Criar Pull Request (PR):**
   - Título descritivo (ex: "Adicionar modo alto contraste [WCAG 1.4.3]")
   - Descrição clara:
     ```markdown
     ## Descrição
     Implementei a funcionalidade de alto contraste...
     
     ## WCAG Conformidade
     - [x] WCAG 1.4.3 (Contrast)
     - [x] WCAG 1.4.11 (Non-text Contrast)
     
     ## Testes Manuais
     - [x] Chrome + axe DevTools
     - [x] NVDA (Windows)
     - [x] Teclado (Tab, Escape, etc.)
     - [x] Zoom 200%
     
     ## Checklist
     - [x] Testes passam (`npm run test:a11y`)
     - [x] HTML semântico
     - [x] ARIA correto
     - [x] Persistência em localStorage
     - [x] Sem `!important` no CSS
     - [x] Respeita `prefers-reduced-motion`
     ```

---

## 📝 Checklist de Pull Request

Antes de submeter um PR, verifique:

### Código
- [ ] HTML é semântico (`<button>`, `<nav>`, `<dialog>`)
- [ ] ARIA está correto (`aria-label`, `aria-expanded`, `aria-controls`)
- [ ] JavaScript sem console errors
- [ ] CSS isolado (Shadow DOM)
- [ ] Nenhum `!important` sem justificativa
- [ ] localStorage para persistência

### Acessibilidade
- [ ] Teclado funciona (Tab, Enter, Escape, Arrows)
- [ ] Foco visível (outline 2px)
- [ ] Contraste ≥ 4.5:1 para texto
- [ ] Anúncios para leitores de tela (`aria-live`)
- [ ] WCAG 2.2 AA passando (axe DevTools)
- [ ] Testes com 2+ leitores de tela

### Testes
- [ ] `npm run test:a11y` passa
- [ ] `npm run test:keyboard` passa
- [ ] `npm run test:screenreader` passa (NVDA/VoiceOver)
- [ ] `npm run build` sucede
- [ ] Bundle size < 50 KB (gzipped)

### Documentação
- [ ] Código comentado em português
- [ ] Referência WCAG (ex: "# WCAG 1.4.3 - Contrast")
- [ ] README.md atualizado se necessário
- [ ] Commit message descritiva

### Conformidade
- [ ] HTML validado (W3C)
- [ ] Sem breaking changes em funcionalidades existentes
- [ ] Compatível com navegadores alvo (Chrome, Firefox, Safari, Edge)

---

## 🧪 Estrutura de Testes

### Testes Automáticos
```bash
# WCAG Conformance
npm run test:a11y

# Keyboard Navigation
npm run test:keyboard

# Screen Reader Compatibility
npm run test:screenreader

# Bundle Size Check
npm run check-bundle-size
```

### Testes Manuais (Obrigatórios)

#### 1. Teclado
```
1. Abra o site
2. Pressione Tab até focar o botão ♿
3. Pressione Enter → Painel abre
4. Tab → Move entre botões
5. Enter → Ativa opção
6. Escape → Fecha painel
7. Tab → Retorna ao botão (sem focus trap)
```

#### 2. Leitor de Tela (NVDA - Windows)
```
1. Baixe NVDA de https://www.nvaccess.org/
2. Abra site
3. Insert+R → Inicia NVDA
4. Tab → Ouça anúncio "Botão, Opções de Acessibilidade"
5. Enter → Ouça "Painel de acessibilidade, caixa de diálogo"
6. Tab → Ouça cada opção ("Botão, Aumentar Fonte")
7. Enter → Ouça confirmação ("Fonte aumentada para 18px")
8. Escape → Ouça "Painel fechado"
```

#### 3. VoiceOver (macOS)
```
1. Cmd+F5 → Inicia VoiceOver
2. VO+Right Arrow → Navega entre elementos
3. Space → Ativa elementos
4. Escape → Sai de elementos/painel
5. VO+U → Abre rotor (navegação rápida)
```

#### 4. Visuais
```
1. Chrome DevTools → Lighthouse → Accessibility → Gerar relatório
2. axe DevTools → Scan → Verificar zero erros
3. WAVE (wave.webaim.org) → Scan → Verificar erros/alertas
4. Zoom 200% → Sem truncamento de texto
5. Alto contraste → Legível
6. Modo escuro → Adequadamente estilizado
```

---

## 🐛 Reportar Bugs

Use GitHub Issues com template:

```markdown
## Descrição
[Descrição clara do bug]

## Passos para Reproduzir
1. ...
2. ...
3. ...

## Comportamento Esperado
[O que deveria acontecer]

## Comportamento Atual
[O que realmente acontece]

## Ambiente
- Navegador: Chrome 120, Firefox 121, Safari 17
- SO: Windows 11, macOS 14, Ubuntu 24.04
- Leitor de Tela: NVDA, VoiceOver, JAWS (se aplicável)

## Impacto em WCAG
Qual critério WCAG viola? (Ex: 2.1.1 Keyboard)

## Screenshots/Screen Recording
[Se aplicável]

## Conformidade WCAG Afetada
- [ ] 1.1 Text Alternatives
- [ ] 1.3 Adaptable
- [ ] 1.4 Distinguishable
- [ ] 2.1 Keyboard Accessible
- [ ] 2.4 Navigable
- [ ] 4.1 Compatible
```

---

## 💡 Sugestões de Funcionalidades

Use GitHub Discussions ou Issues com rótulo `enhancement`:

```markdown
## Sugestão
[Descrição clara da funcionalidade]

## Por quê?
[Justificativa — como melhora acessibilidade?]

## WCAG Relacionado
Qual critério WCAG cobriria isso?

## Impacto Esperado
[Como afetaria usuários com deficiência]
```

---

## 📚 Recursos Educacionais

### Antes de Contribuir, Leia:
1. **[WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)**
2. **[WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)**
3. **[MDN: Web Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)**
4. **[ABNT NBR 17225](https://www.abnt.org.br/)** (solicitar ao INMETRO)

### Ferramentas Recomendadas:
- **axe DevTools** — Teste automático de acessibilidade
- **WAVE** — Validação visual
- **NVDA** — Leitor de tela (gratuito, Windows/Linux)
- **VoiceOver** — Leitor de tela nativo (macOS/iOS)
- **WebAIM Contrast Checker** — Teste de contraste

---

## 🤝 Código de Conduta

- Respeite todos os contribuintes, independentemente de deficiência ou experiência
- Forneça feedback construtivo e educado
- Priorize inclusão e acessibilidade em todas as discussões
- Reporte comportamento inapropriado para orientador

---

## ❓ Dúvidas?

- **Acessibilidade?** → Consulte [docs/WCAG-CHECKLIST.md](./docs/WCAG-CHECKLIST.md)
- **Arquitetura?** → Leia [AGENTS.md](./AGENTS.md)
- **Padrões de código?** → Veja [.github/copilot-instructions.md](./.github/copilot-instructions.md)
- **Testes?** → Siga [Estrutura de Testes](#estrutura-de-testes)
- **Ainda com dúvida?** → Abra uma discussion no GitHub

---

## 🎖️ Reconhecimento

Todos os contribuintes serão reconhecidos em:
- [CONTRIBUTORS.md](./CONTRIBUTORS.md)
- Relatório final de IC
- Artigo científico (se publicado)

---

**Obrigado por contribuir para acessibilidade digital! 🎉**

---

Última atualização: 2026-06-21
