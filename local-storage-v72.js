/* Error Lab V7.2: lossless local JSON compression; existing keys and backup format unchanged. */
window.el72Storage=(()=>{
 const prefix='el72-gzip-v1:';
 function encode(raw){
  raw=String(raw);
  if(!window.pako)throw Error('저장 모듈 로딩 실패. 페이지를 새로고침하세요.');
  const bytes=window.pako.gzip(raw);let binary='';
  for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
  const packed=prefix+btoa(binary);return packed.length<raw.length?packed:raw;
 }
 function decode(value){if(value===null||!value.startsWith(prefix))return value;
  if(!window.pako)throw Error('압축 읽기 모듈을 불러오지 못했습니다.');
  const bytes=Uint8Array.from(atob(value.slice(prefix.length)),c=>c.charCodeAt(0));return window.pako.ungzip(bytes,{to:'string'});
 }
 const getItem=key=>decode(localStorage.getItem(key));
 function setItem(key,raw){
  const packed=encode(raw);
  // Do not delete the old value before saving: a failed native setItem leaves it intact.
  try{localStorage.setItem(key,packed)}catch(e){
   if(e.name==='QuotaExceededError'||e.code===22||e.code===1014||/quota/i.test(e.message))throw Error('브라우저 저장 공간이 부족합니다. 기존 저장본은 유지됩니다. 백업 후 저장 공간을 확인하세요.');
   throw e;
  }
 }
 function compactExisting(){
  const keys=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&/^(errorlab:|errorlab-analysis52:|errorlab-v6-workspace:)/.test(k))keys.push(k)}
  for(const k of keys){try{const raw=localStorage.getItem(k);if(!raw||raw.startsWith(prefix))continue;JSON.parse(raw);const packed=encode(raw);if(packed.length<raw.length&&decode(packed)===raw)localStorage.setItem(k,packed)}catch(e){console.warn('Error Lab: existing record left unchanged',k,e)}}
 }
 try{compactExisting()}catch(e){console.warn('Error Lab storage migration not available',e)}
 return {getItem,setItem,encode,decode};
})();
