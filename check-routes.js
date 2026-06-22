// check-routes.js
const fs = require('fs');
const path = require('path');

// Cale către fișierul cu articole
const articlesPath = path.join(__dirname, 'src', 'components', 'Articole', 'articles', 'data', 'articles.js');

// Citește fișierul manual și extrage articolele
const fileContent = fs.readFileSync(articlesPath, 'utf8');

// Extrage array-ul de articole folosind regex simplu
const articlesMatch = fileContent.match(/export const articles = (\[[\s\S]*?\]);/);
if (!articlesMatch) {
  console.error('❌ Nu am găsit array-ul de articole în fișier!');
  process.exit(1);
}

try {
  // Înlocuiește export cu variabilă și evaluează
  const articlesCode = `const articles = ${articlesMatch[1]}; articles;`;
  const articles = eval(articlesCode);
  
  console.log('🔍 Verificare rute articole:');
  console.log(`Total articole găsite: ${articles.length}\n`);
  
  articles.forEach((article, index) => {
    const route = `/articole/${article.slug}`;
    const slugDir = path.join(__dirname, 'src', 'app', 'articole', '[slug]');
    const pageFile = path.join(slugDir, 'page.jsx');
    
    console.log(`${index + 1}. ${article.title}`);
    console.log(`   Slug: ${article.slug}`);
    console.log(`   Ruta: ${route}`);
    console.log(`   Director [slug]: ${fs.existsSync(slugDir) ? '✅' : '❌'}`);
    console.log(`   Fișier page.jsx: ${fs.existsSync(pageFile) ? '✅' : '❌'}`);
    console.log('');
  });
  
  // Verifică structura
  console.log('\n📁 Structura directoarelor aplicație:');
  console.log('=' .repeat(50));
  
  const checkAppDir = path.join(__dirname, 'src', 'app');
  if (fs.existsSync(checkAppDir)) {
    const items = fs.readdirSync(checkAppDir, { withFileTypes: true });
    
    // Verifică dacă există directorul 'articole'
    const articoleDir = items.find(item => item.isDirectory() && item.name === 'articole');
    console.log(`📁 articole/: ${articoleDir ? '✅' : '❌'}`);
    
    if (articoleDir) {
      const articolePath = path.join(checkAppDir, 'articole');
      const articoleItems = fs.readdirSync(articolePath, { withFileTypes: true });
      
      // Verifică dacă există [slug]
      const slugDir = articoleItems.find(item => item.isDirectory() && item.name === '[slug]');
      console.log(`   📁 [slug]/: ${slugDir ? '✅' : '❌'}`);
      
      if (slugDir) {
        const slugPath = path.join(articolePath, '[slug]');
        const slugFiles = fs.readdirSync(slugPath, { withFileTypes: true });
        const pageFile = slugFiles.find(item => !item.isDirectory() && item.name === 'page.jsx');
        console.log(`      📄 page.jsx: ${pageFile ? '✅' : '❌'}`);
      }
    }
    
    // Verifică dacă există 'Blog' sau 'blog'
    const blogDir = items.find(item => item.isDirectory() && item.name.toLowerCase() === 'blog');
    console.log(`📁 Blog/: ${blogDir ? '✅ (' + blogDir.name + ')' : '❌'}`);
    
    if (blogDir) {
      const blogPath = path.join(checkAppDir, blogDir.name);
      const blogFiles = fs.readdirSync(blogPath, { withFileTypes: true });
      const blogPage = blogFiles.find(item => !item.isDirectory() && item.name === 'page.jsx');
      console.log(`   📄 page.jsx: ${blogPage ? '✅' : '❌'}`);
    }
  }
  
  // Verifică dacă există conflicte de caz
  console.log('\n⚠️  Verificare conflicte caz litere:');
  const allDirs = items.filter(item => item.isDirectory()).map(dir => dir.name);
  const blogVariants = allDirs.filter(name => name.toLowerCase() === 'blog');
  if (blogVariants.length > 1) {
    console.log(`❌ Conflict: Ambele "${blogVariants.join('" și "')}" există!`);
    console.log('   Păstrează doar una (recomand: Blog)');
  } else if (blogVariants.length === 1) {
    console.log(`✅ Un singur director blog: ${blogVariants[0]}`);
  }
  
} catch (error) {
  console.error('❌ Eroare la parsare:', error.message);
}