const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

async function run() {
  const htmlPath = path.join(__dirname, '..', 'examples', 'embed-test.html');
  const bundlePath = path.join(__dirname, '..', 'dist', 'accessibility-menu.min.js');

  if (!fs.existsSync(htmlPath)) {
    console.error('embed-test.html não encontrado em examples/');
    process.exit(2);
  }
  if (!fs.existsSync(bundlePath)) {
    console.error('Bundle não encontrado em dist/. Execute npm run build');
    process.exit(2);
  }

  const html = fs.readFileSync(htmlPath, 'utf8');
  const bundle = fs.readFileSync(bundlePath, 'utf8');

  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    resources: 'usable',
    url: 'http://localhost'
  });

  // Injetar o bundle diretamente no DOM para simular incorporação
  const scriptEl = dom.window.document.createElement('script');
  scriptEl.textContent = bundle;
  dom.window.document.body.appendChild(scriptEl);

  // Aguardar inicialização
  await new Promise((r) => setTimeout(r, 300));

  const results = {};

  // Verificar API exposta
  results.accessibilityMenuPresent = !!dom.window.AccessibilityMenu;
  results.isInitialized = results.accessibilityMenuPresent ? dom.window.AccessibilityMenu.isInitialized() : false;

  // Encontrar o host (elemento com shadowRoot)
  const bodyChildren = Array.from(dom.window.document.body.children);
  const host = bodyChildren.find((el) => !!el.shadowRoot);
  results.hostFound = !!host;

  if (host) {
    const sr = host.shadowRoot;
    const toggle = sr.querySelector('#a11y-toggle');
    const panel = sr.querySelector('#a11y-panel');
    const readingMaskButton = sr.querySelector('#a11y-magnifier');
    results.toggleFound = !!toggle;
    results.panelFound = !!panel;
    results.readingMaskButtonFound = !!readingMaskButton;
    results.readingMaskLabel = readingMaskButton ? readingMaskButton.textContent.includes('Máscara') : false;

    // Simular clique no toggle
    if (toggle) {
      toggle.click();
      await new Promise((r) => setTimeout(r, 100));
      results.panelOpenAfterClick = panel.classList.contains('a11y-open');

      // Fechar novamente
      toggle.click();
      await new Promise((r) => setTimeout(r, 50));
      results.panelClosedAfterSecondClick = !panel.classList.contains('a11y-open');
    }
  }

  console.log('=== Resultado do Teste de Incorporação (jsdom) ===');
  console.log(JSON.stringify(results, null, 2));

  // Sair com código 0 se testes básicos passaram
  const ok = results.accessibilityMenuPresent && results.isInitialized && results.hostFound && results.toggleFound && results.panelFound && results.panelOpenAfterClick;
  process.exit(ok ? 0 : 3);
}

run().catch((err) => {
  console.error('Erro ao rodar teste:', err);
  process.exit(1);
});
