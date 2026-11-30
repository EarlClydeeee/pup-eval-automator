export default defineBackground(() => {
  // Background service worker required by MV3; no active logic.
  // #region agent log
  fetch('http://127.0.0.1:7252/ingest/6c9b57f4-2dae-4466-8002-fcd2b77050b7',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'34f5a7'},body:JSON.stringify({sessionId:'34f5a7',runId:'post-fix',hypothesisId:'H6',location:'background.ts:startup',message:'Extension background started after --test-type fix',data:{hasBrowser:typeof browser!=='undefined'},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
});
