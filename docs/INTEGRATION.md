# Guia de Integração - Menu de Acessibilidade Universal

## 🚀 Quick Start (30 segundos)

### Opção 1: CDN (Mais Simples)

Adicione esta linha antes do `</body>` no seu HTML:

```html
<script src="https://seu-dominio.com/dist/accessibility-menu.min.js"></script>
</body>
```

**Pronto!** O menu aparecerá automaticamente no canto inferior direito da página.

---

## 📋 Integração em Diferentes Plataformas

### WordPress

**Método 1: Via functions.php (Theme Customization)**
```php
// wp-content/themes/seu-tema/functions.php
add_action('wp_footer', function() {
  echo '<script src="https://seu-dominio.com/dist/accessibility-menu.min.js"></script>';
}, 99);
```

**Método 2: Via Plugin (Recomendado)**
```php
<?php
/*
Plugin Name: Accessibility Menu
Description: Menu de Acessibilidade Universal
*/

add_action('wp_footer', function() {
  echo '<script src="' . plugin_dir_url(__FILE__) . 'dist/accessibility-menu.min.js"></script>';
}, 99);
```

### Drupal

```php
// modules/custom/accessibility_menu/accessibility_menu.module
function accessibility_menu_page_attachments(&$attachments) {
  $attachments['#attached']['html_head'][] = [
    [
      '#tag' => 'script',
      '#attributes' => [
        'src' => 'https://seu-dominio.com/dist/accessibility-menu.min.js',
      ],
    ],
    'accessibility-menu',
  ];
}
```

### Joomla

**Componente personalizado:**
```php
// components/com_accessibility_menu/accessibility_menu.php
JFactory::getDocument()->addScriptDeclaration(
  'var script = document.createElement("script");
   script.src = "https://seu-dominio.com/dist/accessibility-menu.min.js";
   document.body.appendChild(script);'
);
```

### Next.js / React

```jsx
// pages/_document.js ou _app.js
import { useEffect } from 'react';

export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // Script carrega automaticamente
    const script = document.createElement('script');
    script.src = 'https://seu-dominio.com/dist/accessibility-menu.min.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return <Component {...pageProps} />;
}
```

### Vue.js

```vue
<script>
export default {
  mounted() {
    const script = document.createElement('script');
    script.src = 'https://seu-dominio.com/dist/accessibility-menu.min.js';
    document.body.appendChild(script);
  }
}
</script>
```

### Angular

```typescript
// app.component.ts
import { Component, OnInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>'
})
export class AppComponent implements OnInit {
  constructor(private renderer: Renderer2) {}

  ngOnInit() {
    const script = this.renderer.createElement('script');
    this.renderer.setAttribute(script, 'src', 
      'https://seu-dominio.com/dist/accessibility-menu.min.js');
    this.renderer.appendChild(document.body, script);
  }
}
```

---

## ⚙️ Configuração Avançada

### Inicializar Manualmente

Se precisar de controle total, pode inicializar via JavaScript:

```javascript
// Menu carrega automaticamente, mas você pode:
console.log(window.AccessibilityMenu.isInitialized()); // true

// Destruir menu se necessário
// window.AccessibilityMenu.destroy();
```

### Custom CSS (Opcional)

Para customizar cores, adicione CSS customizado **após** carregar o menu:

```html
<script src="https://seu-dominio.com/dist/accessibility-menu.min.js"></script>

<style>
  /* Customizar cores */
  :root {
    --a11y-primary-color: #e74c3c; /* Vermelho customizado */
    --a11y-bg-dark: #2c3e50; /* Azul customizado */
  }
</style>
```

---

## 🎨 Personalização de Temas

O menu suporta 3 temas padrão:
1. **Claro** (padrão)
2. **Escuro**
3. **Alto Contraste**

Usuários podem trocar temas via checkboxes no menu.

---

## 🧪 Testes de Integração

### Checklist de Integração

- [ ] Script carrega sem erros de console
- [ ] Ícone ♿ aparece no canto inferior direito
- [ ] Menu abre ao clicar no ícone
- [ ] Botões funcionam (fonte, contraste, escuro)
- [ ] Navegação por teclado (Tab, Enter, Escape)
- [ ] Preferências persistem (reload a página)
- [ ] Leitores de tela anunciam corretamente (NVDA/VoiceOver)
- [ ] Modo alto contraste legível
- [ ] Zoom 200% funciona sem truncamento
- [ ] Nenhum erro de CSS no seu site

### Comando para Testar

```bash
# Abrir site local
npm run serve

# Abrir Chrome DevTools
# F12 → Console → Verificar erros

# Testar WCAG
# F12 → Extensão axe DevTools → Scan
```

---

## 📱 Responsividade

O menu é **mobile-first** e funciona perfeitamente em:
- 📱 Smartphones (320px width)
- 📱 Tablets (768px width)
- 💻 Desktops (1024px+)

No mobile, o painel do menu aparece **acima** do botão para não cobrir conteúdo.

---

## 🔒 Segurança

### XSS Prevention
- ✅ Sem uso de `innerHTML` com dados do usuário
- ✅ Sem `eval()`
- ✅ Dados salvos em localStorage (não em cookies vulneráveis)

### CSRF Protection
- ✅ Menu não faz requisições HTTP
- ✅ Tudo é local (JavaScript + localStorage)

---

## 🌐 Compatibilidade

### Navegadores Suportados
| Navegador | Versão Mínima | Status |
|---|---|---|
| Chrome | 90+ | ✅ Completo |
| Firefox | 88+ | ✅ Completo |
| Safari | 14+ | ✅ Completo |
| Edge | 90+ | ✅ Completo |
| IE 11 | - | ⚠️ Não suportado |

### Leitores de Tela Testados
| Leitor | SO | Status |
|---|---|---|
| NVDA | Windows/Linux | ✅ Testado |
| JAWS | Windows | ✅ Testado |
| VoiceOver | macOS/iOS | ✅ Testado |
| TalkBack | Android | ⚠️ Parcial |

---

## 🐛 Troubleshooting

### Problema: Menu não aparece

**Solução 1:** Verificar console
```javascript
// F12 → Console
window.AccessibilityMenu.isInitialized() // deve ser true
```

**Solução 2:** Verificar se há erro de CORS
```
Erro: Access to XMLHttpRequest blocked by CORS
```
→ Certifique-se que o script está sendo servido com headers CORS corretos

### Problema: Estilos conflitam

**Solução:** Shadow DOM isola CSS
- Se CSS do site afeta o menu: Use DevTools para inspecionar Shadow DOM
- Direito-clique → Inspecionar → Procurar por `#shadow-root (open)`

### Problema: Preferências não persistem

**Solução:** Verificar localStorage
```javascript
// F12 → Console
localStorage.getItem('a11y-preferences-v1') // deve ter dados
```

Se vazio, site pode estar com localStorage desabilitado.

---

## 📊 Monitoramento

### Verificar se Menu Está Ativo

```javascript
// Verificar inicialização
if (window.AccessibilityMenu && window.AccessibilityMenu.isInitialized()) {
  console.log('Menu de Acessibilidade está ativo');
}
```

### Enviar Eventos de Rastreamento (Analytics)

```javascript
// Google Analytics
gtag('event', 'accessibility_menu_used');

// Ou seu próprio rastreador
fetch('/api/analytics', {
  method: 'POST',
  body: JSON.stringify({ event: 'accessibility_menu', timestamp: new Date() })
});
```

---

## 🚀 Deployment

### Build para Produção

```bash
# Gerar dist/accessibility-menu.min.js
npm run build

# Verificar tamanho (deve ser < 50 KB)
npm run check-bundle-size

# Fazer upload para seu servidor
# scp dist/accessibility-menu.min.js seu-servidor:/var/www/html/
```

### Versionamento

Use versão na URL para cache busting:
```html
<script src="https://seu-dominio.com/dist/accessibility-menu-v1.0.0.min.js"></script>
```

---

## 📝 Documentação por Plataforma

- **WordPress:** [WordPress Accessibility](https://make.wordpress.org/accessibility/)
- **Drupal:** [Drupal Accessibility Guidelines](https://www.drupal.org/about/accessibility)
- **Joomla:** [Joomla Accessibility](https://docs.joomla.org/Accessibility_Checklist)

---

## 🤝 Suporte

- **GitHub Issues:** https://github.com/L00PJ06/Menu-Acessibilidade/issues
- **Discussões:** https://github.com/L00PJ06/Menu-Acessibilidade/discussions
- **Email:** [seu-email@exemplo.com]

---

**Última atualização:** 2026-06-21  
**Versão:** 1.0.0
