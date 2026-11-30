'use strict';
// Navigation only: existing routes, page implementations, record identifiers and saved data are preserved.
const PLATFORM_MODULES=[
 {id:'workspace',title:'Workspace',icon:'⌂',route:'workspace',description:'Your connected management workspace'},
 {id:'esg',title:'ESG & Sustainability',icon:'▦',route:'dashboard',description:'Materiality, collection, carbon and reporting'},
 {id:'risk',title:'Risk Management',icon:'△',route:'risks',description:'Accountable risks, controls and treatments'},
 {id:'strategy',title:'Strategy & Performance',icon:'↗',route:'initiatives',description:'Initiatives, baselines, targets and delivery'},
 {id:'assurance',title:'Audit & Approvals',icon:'✓',route:'audit',description:'Review queues and activity history'},
 {id:'knowledge',title:'Knowledge Hub',icon:'◈',route:'knowledge',description:'Shared ESG and GRC methods and evidence'},
 {id:'settings',title:'Settings',icon:'⚙',route:'settings',description:'Organisation, workflow and workspace controls'}
];
const PLATFORM_FEATURES=[
 ['workspace','Workspace','workspace','Module overview and quick access'],
 ['dashboard','ESG Overview','esg','Executive dashboard, readiness, emissions and KPIs'],
 ['topics','Materiality Assessment','esg','Double materiality, impact and financial scoring'],
 ['surveys','Stakeholder Surveys','esg','Engagement responses and topic scores'],
 ['indicators','Data Collection','esg','Indicators, entry forms, evidence and review'],
 ['quality','Data Quality & Trends','esg','Duplicates, missing data, anomalies, history and unit conversion'],
 ['consolidation','Consolidation','esg','Entities, boundaries, equity weighting and baseline adjustments'],
 ['carbon','Carbon Inventory','esg','GHG Scope 1, Scope 2 and Scope 3 emissions'],
 ['planning','Scenarios & Benchmarks','esg','Forecasts, emissions and energy models and peer comparisons'],
 ['reportstudio','Report Studio','esg','Combined framework reports, templates and exports'],
 ['disclosures','Disclosure Register','esg','Disclosure references, indicator mappings and legacy reporting packs'],
 ['library','ESG Libraries','esg','Frameworks, metrics, formulas, workbook, crosswalks and sources'],
 ['risks','Risk Register','risk','Risk assessment, controls, treatments and owners'],
 ['initiatives','Initiatives & KPIs','strategy','Performance, current values, baselines, milestones and targets'],
 ['audit','Audit & Approvals','assurance','Submitted records, review decisions and audit history'],
 ['knowledge','ESG & GRC Knowledge','knowledge','Practices, risks, controls, policy outlines, topics and survey libraries'],
 ['evidence','Evidence Library','knowledge','Source files, attachments and downloads'],
 ['settings','Organisation & Settings','settings','Reporting configuration, entities, backup, restore and reset'],
 ['operations','Workflow & Operations','settings','Review stages, roles, reminders, imports, factors, archives and versions'],
 ['coverage','Requirements Audit','settings','Line-by-line scope coverage and implementation gaps']
].map(([route,title,module,description])=>({route,title,module,description}));
const ESG_SECTIONS=[
 {title:'Overview',route:'dashboard',pages:['dashboard']},
 {title:'Materiality',route:'topics',pages:['topics','surveys']},
 {title:'Data',route:'indicators',pages:['indicators','quality','consolidation']},
 {title:'Carbon',route:'carbon',pages:['carbon','planning']},
 {title:'Reporting',route:'reportstudio',pages:['reportstudio','disclosures']},
 {title:'Libraries',route:'library',pages:['library']}
];
const featureByRoute=route=>PLATFORM_FEATURES.find(f=>f.route===route);
const moduleByRoute=route=>PLATFORM_MODULES.find(m=>m.id===featureByRoute(route)?.module);
function platformHome(){let queue=Object.keys(schemas).reduce((n,t)=>n+db[t].filter(r=>r.status==='Submitted').length,0);return head('Your management workspace','Explore the connected isorobot modules and move into the work you need.',`<button onclick="openFeatureFinder()">Find feature <kbd>Ctrl K</kbd></button>`).replace('SUSTAINABILITY & ESG','ENTERPRISE WORKSPACE')+`<section class="workspace-banner"><div class="eyebrow">ISOROBOT · ENTERPRISE MANAGEMENT</div><h2>One workspace. Connected decisions.</h2><p>Move between sustainability, risk, performance, assurance and knowledge with a consistent working experience.</p><a class="workspace-cta" href="#dashboard">Open ESG & Sustainability →</a></section><div class="module-grid">${PLATFORM_MODULES.filter(m=>!['workspace','settings'].includes(m.id)).map(m=>`<a class="module-card" href="#${m.route}"><span class="module-icon">${m.icon}</span><h2>${esc(m.title)}</h2><p>${esc(m.description)}</p><span class="module-open">Open module →</span></a>`).join('')}<a class="module-card admin-card" href="#settings"><span class="module-icon">⚙</span><h2>Workspace settings</h2><p>Manage organisation settings, workflows, source data and backups.</p><span class="module-open">Manage workspace →</span></a></div><div class="workspace-summary">${stat('Reporting entities',db.entities.length,'Current organisation boundary')}${stat('ESG indicators',db.indicators.length,'Existing collection register')}${stat('Open initiatives',db.initiatives.filter(r=>progress(r)<100).length,'Strategy & performance')}${stat('Awaiting review',queue,'Across connected registers')}</div>`}
function secondaryRoutes(route){if(['topics','surveys'].includes(route))return ['topics','surveys'];if(['indicators','quality','consolidation'].includes(route))return ['indicators','quality','consolidation'];if(['carbon','planning'].includes(route))return ['carbon','planning'];if(['reportstudio','disclosures'].includes(route))return ['reportstudio','disclosures'];if(['knowledge','evidence'].includes(route))return ['knowledge','evidence'];if(['settings','operations','coverage'].includes(route))return ['settings','operations','coverage'];return []}
function platformNavigation(){let feature=featureByRoute(page),module=moduleByRoute(page);document.getElementById('nav').innerHTML=PLATFORM_MODULES.map(m=>`<a href="#${m.route}" class="${module?.id===m.id?'active':''} ${m.id==='settings'?'nav-settings':''}" title="${esc(m.title)}" ${module?.id===m.id?'aria-current="page"':''}><i aria-hidden="true">${m.icon}</i><span>${esc(m.title)}</span></a>`).join('');document.querySelector('.sidefoot').innerHTML=`${esc(db.settings.name)}<br><small>${esc(db.settings.year)} · Local workspace</small>`;document.querySelector('header em').textContent=module?.title||'Enterprise Workspace';let tabs=module?.id==='esg'?ESG_SECTIONS.map(s=>({title:s.title,href:'#'+s.route,active:s.pages.includes(page)})):secondaryRoutes(page).map(route=>({title:featureByRoute(route).title,href:'#'+route,active:page===route}));document.getElementById('tabs').innerHTML=`<a href="#workspace" class="workspace-crumb" title="Go to workspace">Workspace</a><span class="module-divider">/</span><span class="module-crumb">${esc(module?.id==='workspace'?'Overview':module?.title||'Workspace')}</span><div class="module-tabs">${tabs.map(t=>`<a href="${t.href}" class="${t.active?'active':''}" ${t.active?'aria-current="page"':''}>${esc(t.title)}</a>`).join('')}</div><button class="feature-finder-button" onclick="openFeatureFinder()" aria-label="Find feature">⌕ <span>Find feature</span> <kbd>Ctrl K</kbd></button>`;let sub=document.getElementById('sectionnav');if(!sub)return;let rows=recordId&&schemas[page]?[{title:'← '+(feature?.title||'Register'),href:'#'+page,active:false},...['Context','Mapping','Evidence','History'].map(t=>({title:t,href:`#${page}/${recordId}/${t}`,active:t===tab}))]:module?.id==='esg'?secondaryRoutes(page).map(route=>({title:featureByRoute(route).title,href:'#'+route,active:page===route})):[];sub.innerHTML=rows.map(t=>`<a href="${t.href}" class="${t.active?'active':''}" ${t.active?'aria-current="page"':''}>${esc(t.title)}</a>`).join('');sub.hidden=!rows.length;document.title='isorobot | '+(feature?.title||'Enterprise Workspace')}
function searchPlatformFeatures(query){let words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);return PLATFORM_FEATURES.filter(f=>{let m=PLATFORM_MODULES.find(m=>m.id===f.module),text=[f.title,f.description,m.title].join(' ').toLowerCase();return words.every(w=>text.includes(w))})}
function featureResults(query){let found=searchPlatformFeatures(query);return `<p class="finder-count">${found.length} features · all existing screens remain available</p><div class="finder-results">${found.map(f=>`<a href="#${f.route}" onclick="closeModal()"><span><b>${esc(f.title)}</b><small>${esc(PLATFORM_MODULES.find(m=>m.id===f.module).title)} · ${esc(f.description)}</small></span><span aria-hidden="true">→</span></a>`).join('')||'<p class="empty">No features found. Try carbon, import, reporting, workflow or backup.</p>'}</div>`}
function openFeatureFinder(){if(document.getElementById('modal').open)return toast('Close the current form before opening feature search. Your unsaved inputs are still available.');modal('Find a feature',`<label class="finder-label" for="feature-search">Search across the workspace</label><input id="feature-search" type="search" placeholder="Try carbon, reporting, evidence, backup…" autocomplete="off" oninput="document.getElementById('feature-results').innerHTML=featureResults(this.value)"><div id="feature-results">${featureResults('')}</div>`);document.getElementById('feature-search').focus()}
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openFeatureFinder()}});
extraPages.workspace=platformHome;
const renderPlatformContent=render;render=function(){renderPlatformContent();platformNavigation()};
parse();
const originalESGGuide=guide;
guide=function(){modal('Working in isorobot',`<div class="help"><b>A lean, connected workspace</b>Choose the management module first, then use the working tabs to reach its features.</div><ul class="guide"><li><b>Workspace:</b> a starting point for all available modules.</li><li><b>ESG & Sustainability:</b> Overview, Materiality, Data, Carbon, Reporting and Libraries.</li><li><b>Risk, Strategy and Audit:</b> open directly from the main menu.</li><li><b>Knowledge Hub:</b> shared ESG/GRC methods and linked source evidence.</li><li><b>Settings:</b> organisation setup, workflows, backups, imports, archives and scope coverage.</li><li><b>Find feature / Ctrl K:</b> search for any existing screen by its name or purpose.</li><li><b>Record tabs:</b> Context, Mapping, Evidence and History stay together when a record is open.</li></ul><div class="actions"><button class="primary" onclick="originalESGGuide()">ESG data & reporting guide</button><button onclick="closeModal();openFeatureFinder()">Find a feature</button><button onclick="closeModal();location.hash='workspace'">Open workspace</button></div>`)};
