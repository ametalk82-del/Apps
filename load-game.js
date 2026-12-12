(() => {
  'use strict';
  const manifest = [{"name": "assets.js", "parts": ["assets-01.bin", "assets-02.bin", "assets-03.bin"], "bytes": 29336219, "sha256": "1e32797b839f25438fea8d081669aa6050e41748ce24070e54323af6931567ad"}, {"name": "media-data.js", "parts": ["media-data-01.bin", "media-data-02.bin", "media-data-03.bin", "media-data-04.bin", "media-data-05.bin", "media-data-06.bin", "media-data-07.bin", "media-data-08.bin", "media-data-09.bin"], "bytes": 59331871, "sha256": "9f1cf45919b227326fc4ecf73f03cb23559fa6184c8a9f2b4d76bf10b9a4bc4f"}, {"name": "game.js", "parts": ["game-01.bin", "game-02.bin", "game-03.bin", "game-04.bin", "game-05.bin", "game-06.bin"], "bytes": 64428689, "sha256": "be27c9d69b718df3adfd0f5582bb5f1261a2b79d449557c0ad17c29b7c543fc3"}];
  const overlay = document.createElement('div');
  overlay.style.cssText='position:fixed;inset:0;z-index:2147483647;display:grid;place-content:center;text-align:center;gap:12px;background:#0b111e;color:white;font:16px system-ui;padding:24px';
  const label=document.createElement('div');
  label.textContent='DBSuper Battle — Loading…';overlay.append(label);document.body.append(overlay);
  const status=document.createElement('div');overlay.append(status);
  let done=0;const total=manifest.reduce((a,x)=>a+x.parts.length,0);
  async function load(entry){
    const pieces=[];
    for(const part of entry.parts){
      const response=await fetch(part);if(!response.ok)throw new Error(part+' HTTP '+response.status);
      pieces.push(await response.arrayBuffer());status.textContent=Math.round(++done/total*100)+'%';
    }
    const stream=new Blob(pieces).stream().pipeThrough(new DecompressionStream('gzip'));
    const code=await new Response(stream).arrayBuffer();
    if(code.byteLength!==entry.bytes)throw new Error(entry.name+' size mismatch');
    const url=URL.createObjectURL(new Blob([code],{type:'application/javascript'}));
    try{await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=url;script.async=false;script.onload=resolve;script.onerror=()=>reject(new Error(entry.name+' could not load'));document.head.append(script);});}
    finally{URL.revokeObjectURL(url);}
  }
  (async()=>{try{if(typeof DecompressionStream==='undefined')throw new Error('Please update your browser.');for(const entry of manifest)await load(entry);overlay.remove();}catch(error){console.error(error);label.textContent='ゲームの読み込みに失敗しました / Loading failed';status.textContent=String(error);}})();
})();
