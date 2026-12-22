import {readdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

// Use Astro's actual build output so changed script/style hashes stay in sync.
export async function publishPolicy(dir='dist/client') {
  const pages=(await readdir(dir,{recursive:true})).filter(f=>f.endsWith('.html'));
  if(!pages.includes('index.html')) throw Error('Missing homepage');
  const policies=new Set();
  for(const page of pages){
    const html=await readFile(join(dir,page),'utf8');
    const policy=html.match(/<meta http-equiv="content-security-policy" content="([^"]+)"/i)?.[1];
    if(!policy || /unsafe-inline|unsafe-eval|[&\r\n]/i.test(policy)) throw Error('Unexpected CSP in '+page);
    for(const directive of ["default-src 'self'","object-src 'none'","base-uri 'self'","form-action 'self'","script-src 'self'","style-src 'self'"]){
      if(!policy.split(';').some(d=>d.trim()===directive||d.trim().startsWith(directive+' '))) throw Error('Missing '+directive+' in '+page);
    }
    policies.add(policy);
  }
  if(policies.size!==1) throw Error('CSP differs across pages. Review page-specific policies before release.');
  const header="  Content-Security-Policy: "+[...policies][0].replace(/;\s*$/,'')+"; frame-ancestors 'none'";
  if(header.length>1990) throw Error('CSP too long for Cloudflare _headers');
  const template=await readFile('public/_headers','utf8');
  if(!template.startsWith('/*\n') || /content-security-policy:/i.test(template)) throw Error('Review public/_headers');
  await writeFile(join(dir,'_headers'),template.replace('/*\n',()=> '/*\n'+header+'\n'));
  console.log('CSP header generated for '+pages.length+' HTML files.');
}
