/* isorobot UI polish: line icons on buttons (picked from each label) and module-specific page labels.
   Runs after the app renders and keeps up with re-renders. Purely visual. */
(function(){
  var P={
    plus:'<path d="M12 5v14M5 12h14"/>',
    download:'<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>',
    upload:'<path d="M12 20V9"/><path d="m7 14 5-5 5 5"/><path d="M5 4h14"/>',
    edit:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/>',
    save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4"/><path d="M8 20v-6h8v6"/>',
    check:'<path d="m5 12 5 5L20 7"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    print:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="1"/><path d="M7 14h10v7H7z"/>',
    reset:'<path d="M4 4v6h6"/><path d="M4.5 15a8 8 0 1 0 1.9-8.3L4 10"/>',
    spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    trash:'<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>',
    x:'<path d="M6 6l12 12M18 6 6 18"/>',
    open:'<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v6H4V5h6"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    report:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>',
    book:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    slides:'<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M12 16v4M8 20h8"/>',
    calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    send:'<path d="M21 3 10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
    comment:'<path d="M4 5h16v11H9l-5 4z"/>'
  };
  /* First matching rule wins, so specific phrases come before general words. */
  var R=[
    [/^(cancel|close)$/,'x'],
    [/print/,'print'],
    [/powerpoint/,'slides'],
    [/restore backup|^import|upload|^restore$/,'upload'],
    [/export|download|backup|reporting pack$/,'download'],
    [/undo|reset|restore as draft/,'reset'],
    [/remove|delete/,'trash'],
    [/return with comment/,'comment'],
    [/submit/,'send'],
    [/approve|validate|review$|^review/,'check'],
    [/^save|save /,'save'],
    [/^edit|amend|recalculate/,'edit'],
    [/preview|^view /,'eye'],
    [/example|quick start|generate|extract/,'spark'],
    [/^(add|install|enter data|new |create|stage)/,'plus'],
    [/calculator/,'calc'],
    [/find/,'search'],
    [/report studio|report|narrative/,'report'],
    [/librar|standards|knowledge|recipes/,'book'],
    [/^open|^use |workbook|→$/,'open']
  ];
  var LEAD=/^[\s＋+↓↑✎↺✧⌕✕×]+/;
  function label(b){return (b.textContent||'').replace(LEAD,'').replace(/\s+/g,' ').trim().toLowerCase()}
  function pick(t){for(var i=0;i<R.length;i++)if(R[i][0].test(t))return R[i][1];return null}
  function stripLead(b){
    for(var n=b.firstChild;n;n=n.nextSibling){
      if(n.nodeType===3){if(!n.nodeValue.trim())continue;n.nodeValue=n.nodeValue.replace(LEAD,'');return}
      return;
    }
  }
  function decorate(b){
    if(b.dataset.iconDone||b.classList.contains('hamb')||b.classList.contains('link'))return;
    if(b.closest('.library-tabs,#tabs,.dialoghead')||b.querySelector('svg'))return;
    var t=label(b);if(t.length<3)return;
    var lead=(b.textContent||'').trim().charAt(0);
    var k=pick(t)||({'+':'plus','＋':'plus','↓':'download','↑':'upload'})[lead];
    b.dataset.iconDone='1';if(!k)return;
    stripLead(b);
    b.insertAdjacentHTML('afterbegin','<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true">'+P[k]+'</svg>');
    b.classList.add('has-icon');
  }
  /* Page label above each title: show the current module instead of a fixed "Sustainability & ESG". */
  function moduleEyebrow(){
    var crumb=document.querySelector('#tabs .module-crumb'),eb=document.querySelector('#app > .head .eyebrow');
    if(!crumb||!eb)return;
    var m=crumb.textContent.trim();
    if(!m||m==='Overview'||m==='ESG & Sustainability')return;
    var want=m.toUpperCase();
    if(eb.textContent!==want&&eb.textContent==='SUSTAINABILITY & ESG')eb.textContent=want;
  }
  /* Empty tables: mark the single "No …" row so CSS can show a placeholder illustration. */
  function emptyCells(){
    document.querySelectorAll('#app td[colspan]:not(.empty-cell)').forEach(function(td){
      var tb=td.closest('tbody,table');
      if(tb&&tb.querySelectorAll('td').length===1&&/^(no |nothing )/i.test(td.textContent.trim()))td.classList.add('empty-cell');
    });
    /* Short plain "No … yet / recorded." paragraphs inside panels get the same placeholder. */
    document.querySelectorAll('#app .panel p:not([class])').forEach(function(p){
      var t=p.textContent.trim();
      if(t.length<70&&/^no [^.]*\.$/i.test(t)&&!p.children.length)p.classList.add('empty');
    });
  }
  function run(root){(root||document).querySelectorAll('button,a.workspace-cta').forEach(decorate);moduleEyebrow();emptyCells()}
  var queued=false;
  new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;run()})})
    .observe(document.body,{childList:true,subtree:true});
  run();
})();
