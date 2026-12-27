"use strict";
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const num=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(n);
const pct=n=>num(n)+'%';
const score=(a)=>a.reduce((x,y)=>x+y,0);
const calculate={
readiness(v,n){let keys=['strategy','data','people','security','evaluation','finance'],names=['Business outcomes','Data quality','People and change','Security','Evaluation','Financial measurement'];let values=keys.map(n),s=score(values),low=names.filter((x,i)=>values[i]===Math.min(...values)).join(', ');return 'Readiness: '+s+'/18 ('+pct(s/18*100)+')\n'+(s>=14?'Candidate for controlled expansion; confirm evaluation and permissions.':s>=8?'Pilot selectively; resolve the weakest dimensions before expansion.':'Build foundations before deploying an agent.')+'\nPriority to improve: '+low+'.\nSecurity or evaluation scored 0? Do not expand access; establish controls first.\nRubric is a self-assessment, not a certification.'},
pipeline(v,n){let remaining=Math.max(0,n('target')-n('won')),win=n('win')/100,deal=n('deal'),conv=n('conv')/100;if(win<=0||deal<=0||conv<=0)throw Error('Enter positive win rate, deal value and conversion rate.');let gross=remaining/win,gap=Math.max(0,gross-n('existing')),opps=Math.ceil(gap/deal),leads=Math.ceil(opps/conv);return 'Remaining bookings: '+money(remaining)+'\nTotal eligible pipeline needed: '+money(gross)+'\nAdditional qualified pipeline gap: '+money(gap)+'\nApproximate new qualified opportunities: '+num(opps)+'\nApproximate accepted leads needed: '+num(leads)+'\nAssumes existing open pipeline is eligible at the same win rate; check deal size, timing, motion and sales-cycle lag.'},
roi(v,n){let hours=(n('hours')-n('review'))*12,gross=Math.max(0,hours)*n('rate')*n('real')/100,cost=n('monthly')*12+n('setup'),net=gross-cost;return 'Net annual hours released: '+num(hours)+'\nModeled realized benefit: '+money(gross)+'\nFirst-year total cost: '+money(cost)+'\nNet first-year benefit: '+money(net)+'\nROI: '+(cost?pct(net/cost*100):'Undefined (zero cost)')+'\nBreak-even realization of positive time value: '+(hours>0&&n('rate')>0?pct(cost/(hours*n('rate'))*100):'Not available')+'\nCapacity is not cash savings. Finance must validate how hours are actually redeployed or costs avoided.'},
visibility(v,n){let t=n('tests'),m=n('mentions'),c=n('cites'),a=n('accurate');if(!t||m>t||c>t||a>m||[t,m,c,a].some(x=>!Number.isInteger(x)))throw Error('Use whole-number counts; observations must be positive; mentions and links cannot exceed observations and accurate mentions cannot exceed mentions.');return 'Mention rate within sample: '+pct(m/t*100)+'\nLinked-source rate within sample: '+pct(c/t*100)+'\nMention accuracy: '+(m?pct(a/m*100):'Not measurable')+'\nInaccurate brand mentions: '+num(m-a)+'\nPriorities: fix incorrect claims, update authoritative evidence, and repeat the same dated query panel. No sample result represents market-wide visibility.'},
motion(v,n){let a=[['ABM',n('abm')],['Demand generation',n('demand')],['PLG',n('plg')],['Partner',n('partner')],['Lifecycle',n('life')]].sort((a,b)=>b[1]-a[1]);let total=score(a.map(x=>x[1]));if(!total)return 'No motion rated ready. Validate ICP, audience evidence and channel capacity first.';return 'Relative opportunity/readiness scores:\n'+a.map(([k,x])=>k+': '+x+'/3 ('+pct(x/total*100)+' of summed score)').join('\n')+'\nHighest-rated: '+a.filter(x=>x[1]===a[0][1]).map(x=>x[0]).join(', ')+'.\nUse this as an agenda, not a budget allocation. Validate customer economics, sales capacity and time to value.'},
rational(v,n){let usage=n('usage'),critical=n('critical'),overlap=n('overlap'),migration=n('migration');let action=critical===3?'Protect critical service; investigate overlap only after dependency review.':usage<40&&overlap>=2?'Candidate for consolidation review, not immediate retirement.':usage>=70&&overlap<=1?'Likely retain; validate business impact and alternatives.':'Investigate adoption, overlap and integration fit.';return v.name+'\nAnnual cost: '+money(n('cost'))+'\nRecommendation: '+action+'\nMigration complexity: '+migration+'/3. '+(migration>=2?'Require dependency map, export and rollback plan.':'Check contract, data portability and replacement cost.')+'\nPotential savings must account for exit fees, migration, replacement and critical capabilities.'},
risk(v,n){let keys=['data','access','security','eval','cost','exit'],names=['Data handling','Access and logging','Security assurance','Evaluation','Cost','Exit plan'];let x=keys.map(n),s=score(x),issues=names.filter((a,i)=>x[i]<2);return 'Diligence score: '+s+'/12\nUnresolved: '+(issues.length?issues.join('; '):'None in this limited rubric')+'\n'+(x.slice(0,3).includes(0)?'STOP: mandatory data, access or security answers are missing; obtain internal approval before connecting.':'Review with Security, Privacy, Procurement and the accountable business owner.')+'\nThis does not certify vendor security or compliance.'},
human(v){if(v.impact==='high'||v.sensitive==='yes')return 'Human-led decision. AI may assist only if data and purpose are explicitly approved. Named authorized personnel must own any consequential decision or commitment.';if(v.reversible==='no'||v.impact==='medium')return 'AI may draft or recommend. Require human approval before external action or irreversible change, with a documented log.';if(v.repeat==='yes')return 'Candidate for bounded automation. Begin read-only; add narrow reversible actions only after evaluation, access approval, logs and rollback.';return 'AI-assisted draft or research. Test repeatability before considering automation.'},
architect(v){let action={read:'Read approved sources and draft only; no writes.',recommend:'Recommend actions, require human approval before execution.',limited:'Allow narrowly scoped writes only after explicit approval, with logs and rollback.'}[v.actions];return 'AGENT SPECIFICATION — '+v.name+'\nAccountable owner: '+v.owner+'\nGoal / trigger: '+v.goal+'\nApproved inputs: '+v.inputs+'\nAllowed actions: '+action+'\nSuccess criteria: '+v.measure+'\nGuardrails: least privilege; cite source IDs and dates; treat retrieved text as untrusted data; stop when source or access is missing.\nTest: known-good case, missing data, conflicting records, permission error and embedded instruction.\nBefore release: owner and Security approve thresholds, cost/time limits, monitoring and rollback.'},
roadmap(v){let label={pipeline:'Pipeline conversion',visibility:'AI brand visibility',customer:'Customer growth',operations:'Campaign operations',governance:'AI governance'}[v.priority];return '90-DAY PLAN — '+label+'\nOwner: '+v.owner+'\nDays 1–30 | Align metric definition and baseline: '+v.baseline+'. Approve data access and pilot scope.\nDays 31–60 | Implement '+v.pilot+' with versioned inputs, test cases, human approvals and weekly exception log.\nDays 61–90 | Evaluate: '+v.threshold+'. Reconcile cost, examine uncertainty, decide scale/iterate/stop.\nDecision gate: named owner, Finance and Security confirm results and controls before expanding.\nQuarterly: refresh assumptions, sources, permissions, costs and evaluation.'}
};
document.querySelectorAll('form[data-tool]').forEach(form=>{let out=form.querySelector('.output'),copy=form.querySelector('.copy');form.addEventListener('submit',event=>{event.preventDefault();let vals=Object.fromEntries(new FormData(form));let n=k=>Number(vals[k]);try{out.textContent=calculate[form.dataset.tool](vals,n);copy.hidden=false}catch(err){out.textContent=err.message;copy.hidden=true}});copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(out.textContent);copy.textContent='Copied';setTimeout(()=>copy.textContent='Copy result',1500)}catch{let range=document.createRange();range.selectNodeContents(out);let s=window.getSelection();s.removeAllRanges();s.addRange(range);copy.textContent='Text selected — copy manually'}})});
const filter=document.getElementById('workflow-filter');filter.addEventListener('input',()=>{let q=filter.value.trim().toLowerCase(),count=0;document.querySelectorAll('.workflow-table tbody tr').forEach(row=>{let show=row.textContent.toLowerCase().includes(q);row.hidden=!show;if(show)count++});document.getElementById('workflow-count').textContent=count+' matching workflow'+(count===1?'':'s')});

document.querySelectorAll('button[data-copy-target]').forEach(button=>{
 button.addEventListener('click',async()=>{
  const target=document.getElementById(button.dataset.copyTarget);
  if(!target)return;
  const original='Copy message';
  try{
    if(!navigator.clipboard||!navigator.clipboard.writeText)throw Error('Clipboard unavailable');
    await navigator.clipboard.writeText(target.textContent.trim());
    button.textContent='Copied!';
    setTimeout(()=>button.textContent=original,1600);
  }catch{
    const range=document.createRange();range.selectNodeContents(target);
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
    button.textContent='Message selected — press Command+C or Ctrl+C';
  }
 });
});

// Keep the book-style navigation synchronized with the section in view.
const guideContents = document.querySelector('.contents');
if (guideContents) {
  const guideItems = Array.from(guideContents.querySelectorAll('a[href^="#"]'))
    .map(link => ({
      link,
      section: link.hash === '#article'
        ? document.querySelector('.story .intro')
        : document.getElementById(link.hash.slice(1))
    })).filter(item => item.section);
  let currentGuideItem = null, guideFrame = 0;
  function syncGuideContents() {
    guideFrame = 0;
    if (!guideItems.length) return;
    const readingLine = Math.min(160, window.innerHeight * .25);
    let item = guideItems[0];
    for (const candidate of guideItems) {
      if (candidate.section.getBoundingClientRect().top <= readingLine) item = candidate;
      else break;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
      item = guideItems[guideItems.length - 1];
    }
    if (item === currentGuideItem) return;
    if (currentGuideItem) currentGuideItem.link.removeAttribute('aria-current');
    item.link.setAttribute('aria-current', 'location');
    currentGuideItem = item;
    if (getComputedStyle(guideContents).position === 'sticky') {
      const nav = guideContents.getBoundingClientRect(), row = item.link.getBoundingClientRect();
      if (row.top < nav.top + 8) guideContents.scrollTop += row.top - nav.top - 8;
      else if (row.bottom > nav.bottom - 8) guideContents.scrollTop += row.bottom - nav.bottom + 8;
    }
  }
  function scheduleGuideContents() {
    if (!guideFrame) guideFrame = requestAnimationFrame(syncGuideContents);
  }
  window.addEventListener('scroll', scheduleGuideContents, {passive:true});
  window.addEventListener('resize', scheduleGuideContents, {passive:true});
  window.addEventListener('hashchange', scheduleGuideContents);
  scheduleGuideContents();
}

// Open deep-linked resources and reveal a workflow even if a previous filter hid it.
function revealGuideResource() {
  const id = location.hash.slice(1);
  if (!/^(tool-[a-z]+|agent-\d+|workflow-\d+)$/.test(id)) return;
  const resource = document.getElementById(id);
  if (!resource) return;
  if (resource.tagName === 'DETAILS') resource.open = true;
  else if (resource.tagName === 'TR' && resource.hidden) {
    const workflowFilter = document.getElementById('workflow-filter');
    if (workflowFilter) {
      workflowFilter.value = '';
      workflowFilter.dispatchEvent(new Event('input', {bubbles:true}));
    }
  }
  requestAnimationFrame(() => resource.scrollIntoView({block:'start',inline:'nearest'}));
}
window.addEventListener('hashchange', revealGuideResource);
document.addEventListener('click', event => {
  const link = event.target.closest && event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) revealGuideResource();
});
revealGuideResource();
