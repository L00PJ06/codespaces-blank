/**
 * Script para verificar tamanho do bundle
 * Uso: npm run check-bundle-size
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const distFile = path.join(__dirname, '..', 'dist', 'accessibility-menu.min.js');

console.log('📦 Verificando tamanho do bundle...\n');

if (!fs.existsSync(distFile)) {
  console.error('❌ Arquivo ' + distFile + ' não encontrado');
  console.error('   Execute: npm run build');
  process.exit(1);
}

// Tamanho sem compressão
const stats = fs.statSync(distFile);
const sizeBytes = stats.size;
const sizeKB = (sizeBytes / 1024).toFixed(2);

// Tamanho com gzip (compressão)
const fileContent = fs.readFileSync(distFile);
zlib.gzip(fileContent, (err, gzipped) => {
  if (err) {
    console.error('❌ Erro ao comprimir:', err);
    process.exit(1);
  }

  const gzippedKB = (gzipped.length / 1024).toFixed(2);

  console.log('📊 Tamanho do Bundle:');
  console.log(`   Minificado:     ${sizeKB} KB`);
  console.log(`   Gzip (prod):    ${gzippedKB} KB`);
  console.log();

  // Meta
  const TARGET_SIZE = 50; // 50 KB
  const gzippedSize = parseFloat(gzippedKB);

  if (gzippedSize < TARGET_SIZE) {
    console.log(`✅ Meta atingida: ${gzippedKB} KB < ${TARGET_SIZE} KB`);
    process.exit(0);
  } else {
    console.warn(`⚠️ Meta não atingida: ${gzippedKB} KB >= ${TARGET_SIZE} KB`);
    console.warn('   Considere otimizar o código ou remover dependências');
    process.exit(1);
  }
});
