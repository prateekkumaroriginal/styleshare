import fs from 'fs';
import path from 'path';

const designs = [
  { id: '2', name: 'minimal', fontHead: 'font-sans tracking-tight font-semibold', fontBody: 'font-sans' },
  { id: '3', name: 'vibrant', fontHead: 'font-sans tracking-tighter uppercase font-black', fontBody: 'font-sans font-bold text-foreground/80' },
  { id: '4', name: 'urban', fontHead: 'font-mono uppercase tracking-widest font-bold', fontBody: 'font-mono text-sm' },
  { id: '5', name: 'soft', fontHead: 'font-sans tracking-wide font-medium', fontBody: 'font-sans font-light' }
];

const copyDir = (src, dest, config) => {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath, config);
    } else if (entry.isFile() && entry.name.endsWith('.tsx')) {
      let content = fs.readFileSync(srcPath, 'utf8');

      // 1. Replace routes
      content = content.replace(/\/1\//g, `/${config.id}/`);
      content = content.replace(/"\/1"/g, `"/${config.id}"`);
      content = content.replace(/href="\/1"/g, `href="/${config.id}"`);
      
      // 2. Replace components paths
      content = content.replace(/\/components\/designs\/d1\//g, `/components/designs/d${config.id}/`);
      
      // 3. Replace component names (e.g. Design1Home -> Design2Home)
      content = content.replace(/Design1/g, `Design${config.id}`);
      
      // 4. Replace themes
      content = content.replace(/theme-editorial/g, `theme-${config.name}`);
      
      // 5. Replace typography
      content = content.replace(/font-serif/g, config.fontHead);
      content = content.replace(/font-sans/g, config.fontBody);

      // Special handling for Design 3 borders
      if (config.id === '3') {
        content = content.replace(/border-border\/50/g, 'border-black border-b-4');
        content = content.replace(/border-border\/30/g, 'border-black border-b-2');
        content = content.replace(/border-border/g, 'border-black border-2 shadow-[4px_4px_0_0_#000]');
        content = content.replace(/shadow-sm/g, 'shadow-[4px_4px_0_0_#000]');
        content = content.replace(/bg-muted\/50/g, 'bg-[#fecdd3]');
        content = content.replace(/bg-muted/g, 'bg-[#fecdd3]');
      }

      // Special handling for Design 4 borders & backgrounds
      if (config.id === '4') {
        content = content.replace(/bg-card/g, 'bg-zinc-900 text-white');
        content = content.replace(/bg-muted/g, 'bg-zinc-800');
        content = content.replace(/border-border/g, 'border-zinc-800');
        content = content.replace(/text-foreground\/60/g, 'text-zinc-500');
        content = content.replace(/text-foreground\/50/g, 'text-zinc-600');
        content = content.replace(/text-primary/g, 'text-indigo-500');
      }

      fs.writeFileSync(destPath, content);
    }
  }
};

// Generate components and app routes
designs.forEach(config => {
  // 1. Components
  const srcComp = path.join(process.cwd(), 'components/designs/d1');
  const destComp = path.join(process.cwd(), `components/designs/d${config.id}`);
  copyDir(srcComp, destComp, config);

  // 2. App routes
  const srcApp = path.join(process.cwd(), 'app/1');
  const destApp = path.join(process.cwd(), `app/${config.id}`);
  copyDir(srcApp, destApp, config);

  console.log(`Generated Design ${config.id} successfully!`);
});
