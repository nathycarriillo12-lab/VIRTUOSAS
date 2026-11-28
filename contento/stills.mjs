import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path';
const root='/home/user/VIRTUOSAS/contento';
const frames=process.argv[2].split(',').map(Number);
const serveUrl=await bundle({entryPoint:path.join(root,'src/index.ts'),publicDir:path.join(root,'public')});
const browser=await openBrowser('chrome',{browserExecutable:'/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'});
const comp=await selectComposition({serveUrl,id:process.env.COMP||'Contento',puppeteerInstance:browser});
for(const f of frames){await renderStill({composition:comp,serveUrl,frame:f,output:`/tmp/claude-0/stills/s${String(f).padStart(4,'0')}.png`,scale:0.4,puppeteerInstance:browser});}
await browser.close({silent:true});
