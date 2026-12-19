import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
const license=['@supabase/auth-js/LICENSE','tslib/LICENSE.txt','tslib/CopyrightNotice.txt'].map(p=>readFileSync('node_modules/'+p,'utf8')).join('\n')
await build({
  stdin:{contents:"export {AuthClient} from '@supabase/auth-js'",resolveDir:process.cwd()},
  bundle:true,target:'es2020',supported:{'template-literal':false},platform:'browser',format:'iife',globalName:'KoreaAuth',
  banner:{js:'// @supabase/auth-js and tslib\n'+license.split(/\r?\n/).map(line=>('// '+line).trimEnd()).join('\n')},minify:true,
  outfile:'../../auth-client.js'
})
