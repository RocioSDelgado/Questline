import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
const read = file => fs.readFileSync('src/' + file, 'utf8');
const script = stripTypeScriptTypes([
  read('shared.ts'),
  read('model.ts').replace(/^export /gm, ''),
  read('ui.ts')
].join('\n'));
new Function(script);
fs.mkdirSync('docs', {recursive:true});
const html = read('template.html')
  .replace('/*STYLE*/', () => read('base.css') + read('app.css'))
  .replace('/*LOGIC*/', () => script);
fs.writeFileSync('docs/index.html', html);
