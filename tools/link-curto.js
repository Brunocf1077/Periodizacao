// Gera link curto: cifra o treino (formato #t=) e grava t/<id>.txt.
// Uso: node tools/link-curto.js "<link longo ou só o código depois de #t=>" [id] [chave]
// Para ATUALIZAR o treino de um aluno sem trocar o link, passe o mesmo id e chave.
const crypto=require('crypto'),fs=require('fs'),path=require('path');
let raw=process.argv[2]||'';raw=raw.includes('#t=')?raw.split('#t=')[1]:raw;raw=raw.trim();
const b64u=b=>b.toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const id=process.argv[3]||Array.from(crypto.randomBytes(8),x=>'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%56]).join('');
const key=process.argv[4]?Buffer.from(process.argv[4].replace(/-/g,'+').replace(/_/g,'/'),'base64'):crypto.randomBytes(16);
const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-128-gcm',key,iv);
const out=Buffer.concat([iv,c.update(raw,'utf8'),c.final(),c.getAuthTag()]);
fs.writeFileSync(path.join(__dirname,'..','t',id+'.txt'),b64u(out));
console.log('https://brunocf1077.github.io/Periodizacao/#c='+id+'.'+b64u(key));
