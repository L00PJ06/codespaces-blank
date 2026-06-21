# Menu de Acessibilidade Universal

> Um menu de acessibilidade **"plugável"** e conformante com **WCAG 2.2 (nível AA)** e **ABNT NBR 17225** para melhorar a experiência de usuários surdos, cegos, mudos e com outras deficiências.

**Projeto:** Iniciação Científica em Acessibilidade Web  
**Orientador:** [Seu Nome]  
**Status:** Em desenvolvimento (Fase 1)

---

## 🎯 Visão Geral

Este projeto desenvolve um componente de acessibilidade **universal** que:

✅ É **plugável** — um único script que qualquer site pode incorporar  
✅ Segue **WCAG 2.2 AA** — conformidade com as principais normas internacionais  
✅ Respeita **ABNT NBR 17225** — norma brasileira de acessibilidade web  
✅ Funciona com **leitores de tela** (NVDA, JAWS, VoiceOver)  
✅ É **100% acessível por teclado** — navegação sem mouse  
✅ Integra **VLibras** — tradução automática para Libras (Língua Brasileira de Sinais)  
✅ Oferece **múltiplas funcionalidades** — fonte, contraste, espaçamento, modo escuro, etc.

---

## 🎓 Contexto Científico

A **acessibilidade web é um direito humano**. Segundo dados da ONU:
- ~1,3 bilhão de pessoas têm alguma deficiência visual
- ~430 milhões têm deficiência auditiva
- No Brasil, ~45 milhões têm alguma deficiência

Apesar disso, **apenas 2%** dos sites brasileiros são acessíveis (pesquisa ACESSIBILIDADE NO BRASIL).

Este projeto contribui para **reduzir essa lacuna** através de pesquisa, desenvolvimento e testes com usuários reais.

---

## 📋 Funcionalidades Essenciais (MVP)

| Funcionalidade | Conformidade | Status |
|---|---|---|
| Navegação por teclado (Tab, Enter, ESC, Setas) | WCAG 2.1.1 | 🟡 Parcial |
| HTML semântico com ARIA | WCAG 1.3.1, 4.1.2 | 🟡 Parcial |
| Alto Contraste | WCAG 1.4.3, 1.4.11 | ⚠️ TODO |
| Aumentar/Diminuir Fonte | WCAG 1.4.4 | ⚠️ TODO |
| Modo Escuro/Claro | Acessibilidade geral | ⚠️ TODO |
| Espaçamento (linhas/letras) | WCAG 1.4.12 | ⚠️ TODO |
| Redução de Movimentos | WCAG 2.3.3 | ⚠️ TODO |
| Integração VLibras | WCAG 1.2.1 | ⚠️ TODO |
| Atalhos de Teclado | WCAG 2.1.4 | ⚠️ TODO |
| Persistência de Preferências | UX | ⚠️ TODO |

---

## 🚀 Quick Start

### 1. Clonar e Instalar
```bash
git clone https://github.com/seu-usuario/Menu-Acessibilidade.git
cd Menu-Acessibilidade
npm install
```

### 2. Estrutura do Projeto
```
.
├── main.html                         # Arquivo atual (exemplo básico)
├── AGENTS.md                         # Guia para agentes de IA 👈 LEIA PRIMEIRO
├── .github/
│   └── copilot-instructions.md       # Instruções Copilot para desenvolvimento
├── docs/
│   ├── WCAG-CHECKLIST.md             # Conformidade WCAG 2.2 em detalhes
│   ├── ARCHITECTURE.md               # Arquitetura técnica (a criar)
│   ├── INTEGRATION.md                # Como integrar em qualquer site (a criar)
│   └── USER_TESTING_REPORT.md        # Resultados de testes com usuários (a criar)
├── src/                              # Código-fonte (a criar)
│   ├── accessibility-menu.js
│   ├── accessibility-menu.css
│   └── modules/
├── dist/                             # Build compilado (a gerar)
├── tests/                            # Testes (a criar)
└── examples/                         # Exemplos de integração (a criar)
```

### 3. Desenvolvimento
```bash
# Iniciar servidor local
npm run serve

# Rodar testes de acessibilidade
npm run test:a11y

# Build para produção
npm run build

# Verificar tamanho do bundle
npm run check-bundle-size
```

---

## 📚 Documentação

- **[AGENTS.md](./AGENTS.md)** — Guia completo para agentes de IA (leia primeiro!)
- **[.github/copilot-instructions.md](./.github/copilot-instructions.md)** — Instruções Copilot
- **[docs/WCAG-CHECKLIST.md](./docs/WCAG-CHECKLIST.md)** — Conformidade WCAG 2.2 em detalhes
- **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** — Arquitetura técnica (a criar)

---

## 🧪 Testes

### Testes Automáticos
```bash
# Conformidade WCAG com axe
npm run test:a11y

# Compatibilidade com leitores de tela
npm run test:screenreader

# Navegação por teclado
npm run test:keyboard
```

### Testes Manuais
1. **Abra com Chrome + axe DevTools** → Instale extensão axe DevTools, zero erros esperados
2. **Teste com NVDA** (Windows) → Download gratuito em https://www.nvaccess.org/
3. **Teste com VoiceOver** (macOS) → Cmd+F5 para ativar
4. **Teclado:**
   - Tab move pelo menu
   - Enter ativa botões
   - Escape fecha
   - Nenhum focus trap
5. **Visuais:**
   - Foco visível (outline 2px)
   - Contraste ≥ 4.5:1 para texto
   - Funciona em 200% zoom
   - Modo escuro/claro legível

---

## 📖 Como Integrar em Qualquer Site

```html
<!-- Copiar e colar essa linha no </body> de qualquer site -->
<script src="https://seu-dominio.com/dist/accessibility-menu.min.js"></script>

<!-- Pronto! O menu aparecerá automaticamente no canto inferior direito -->
```

Para mais detalhes: [docs/INTEGRATION.md](./docs/INTEGRATION.md) (a criar)

---

## 🤝 Contribuir

Veja [CONTRIBUTING.md](./CONTRIBUTING.md) para diretrizes de desenvolvimento.

### Padrão de Commit
```bash
git commit -m "feat(a11y-core): implementar navegação por teclado"
git commit -m "fix(keyboard): resolver bug do focus trap"
git commit -m "test(wcag): adicionar testes de contraste"
git commit -m "docs(api): documentar métodos públicos"
```

---

## 🔍 Pesquisa e Referências

- [WCAG 2.2 Specification](https://www.w3.org/TR/WCAG22/)
- [ABNT NBR 17225](https://www.abnt.org.br/)
- [WAI-ARIA Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [VLibras API](https://www.vlibras.gov.br/doc.html)
- [MDN Web Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

---

## 📊 Timeline de Desenvolvimento

| Fase | Duração | Status | Descrição |
|---|---|---|---|
| **1. Pesquisa** | 2-3 semanas | 🟡 Em andamento | Revisão bibliográfica + estudo de normas |
| **2. Arquitetura** | 2-3 semanas | ⚠️ TODO | Design técnico + prototipação |
| **3. Desenvolvimento** | 3-4 semanas | ⚠️ TODO | Implementação completa + testes automáticos |
| **4. Testes com Usuários** | 3 semanas | ⚠️ TODO | 8-12 usuários com deficiência |
| **5. Análise de Dados** | 2 semanas | ⚠️ TODO | Processamento e documentação de resultados |
| **6. Finalização** | 1 semana | ⚠️ TODO | Revisão + artigo final |

---

## 📞 Contato

- **Orientador:** [Seu Nome] — [email]
- **GitHub Issues:** Reporte bugs e sugira funcionalidades
- **Discussões:** Faça perguntas sobre acessibilidade

---

## 📄 Licença

MIT — Livre para usar, modificar e distribuir.

---

## 📝 Changelog

### v0.1.0 (Atual)
- [x] Estrutura inicial do projeto
- [x] Criação de guia AGENTS.md para agentes de IA
- [x] Instruções Copilot (copilot-instructions.md)
- [x] Checklist WCAG 2.2 detalhado
- [ ] Código-fonte da v1.0 do menu

---

**Última atualização:** 2026-06-21  
**Mantenedor:** [Seu Nome]

