'use strict';
// Keep the local state and downloadable backups as ordinary JSON.
const EL42_LIMIT=900000;
async function el42Encode(raw){
 if(new TextEncoder().encode(raw).length<EL42_LIMIT)return raw;
 if(typeof CompressionStream==='undefined')throw Error('이 브라우저는 압축 저장을 지원하지 않습니다. 최신 Chrome/Edge/Safari를 이용하세요.');
 const bytes=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
 let binary='';for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
 const payload='gzip-v1:'+btoa(binary);
 if(payload.length>=EL42_LIMIT)throw Error('압축 후에도 클라우드 한도를 초과했습니다. JSON 백업이 필요합니다.');
 return payload;
}
async function el42Decode(payload){
 if(typeof payload!=='string')throw Error('저장 형식 오류');
 if(!payload.startsWith('gzip-v1:'))return JSON.parse(payload);
 const binary=atob(payload.slice(8)),bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
 return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
}
async function el42Check(raw){return new TextEncoder().encode(await el42Encode(raw)).length;}
window.el42Encode=el42Encode;window.el42Decode=el42Decode;window.el42Check=el42Check;
