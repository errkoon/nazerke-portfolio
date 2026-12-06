(function(){
var LANGS=['kk','ru','en'],cache={};
function pick(){var q=new URLSearchParams(location.search).get('lang'),s;try{s=localStorage.getItem('lang')}catch(e){}return LANGS.includes(q)?q:LANGS.includes(s)?s:'ru'}
function renderProjects(d){
 var grid=document.getElementById('project-grid'),dialog=document.getElementById('project-dialog'),content=document.getElementById('dialog-content');
 if(!grid||!d.project_cards)return;
 grid.innerHTML='';
 d.project_cards.forEach(function(p){
  var card=document.createElement('article');card.className='project-card';
  if(p.image){var img=document.createElement('img');img.src=p.image;img.alt=p.title+' preview';img.loading='lazy';card.appendChild(img)}
  else{var visual=document.createElement('div');visual.className='project-placeholder';visual.textContent='StudyFlow';card.appendChild(visual)}
  var body=document.createElement('div');body.className='project-card-body';
  var tag=document.createElement('p');tag.className='project-type';tag.textContent=p.type;
  var title=document.createElement('h3');title.textContent=p.title;
  var desc=document.createElement('p');desc.textContent=p.desc;
  body.append(tag,title,desc);
  var actions=document.createElement('div');actions.className='project-actions';
  if(p.image){var view=document.createElement('button');view.type='button';view.textContent=p.button;view.addEventListener('click',function(){content.innerHTML='';var h=document.createElement('h3');h.textContent=p.title;var im=document.createElement('img');im.src=p.image;im.alt=p.title+' screenshot';im.className='dialog-image';content.append(h,im);if(p.repo){var a=document.createElement('a');a.href=p.repo;a.target='_blank';a.rel='noopener';a.textContent='GitHub repository ↗';content.append(a)}dialog.showModal()});actions.appendChild(view)}
  if(p.repo){var link=document.createElement('a');link.href=p.repo;link.target='_blank';link.rel='noopener';link.textContent=p.image?'GitHub ↗':p.button;actions.appendChild(link)}
  body.appendChild(actions);card.appendChild(body);grid.appendChild(card);
 });
}
function apply(d,l){
 document.documentElement.lang=l;document.title=d.meta_title;
 document.querySelector('meta[name=description]').content=d.meta_desc;
 document.querySelectorAll('[data-i18n]').forEach(function(e){e.textContent=d[e.dataset.i18n]||''});
 document.querySelectorAll('[data-i18n-alt]').forEach(function(e){e.alt=d[e.dataset.i18nAlt]||''});
 document.querySelectorAll('[data-i18n-aria]').forEach(function(e){e.setAttribute('aria-label',d[e.dataset.i18nAria]||'');if(e.tagName==='BUTTON')e.textContent=d[e.dataset.i18nAria]||''});
 document.querySelectorAll('[data-list]').forEach(function(u){u.innerHTML='';(d[u.dataset.list]||[]).forEach(function(t){var p=t.split('|'),li=document.createElement('li');li.textContent=p[0];if(p.length>1){var sub=document.createElement('ul');p.slice(1).forEach(function(c){var q=document.createElement('li');q.textContent=c;sub.appendChild(q)});li.appendChild(sub)}u.appendChild(li)})});
 document.querySelectorAll('.langs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});
 renderProjects(d);
}
function load(l){var go=function(d){apply(d,l)};if(cache[l])return go(cache[l]);fetch('i18n/'+l+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){cache[l]=d;go(d)}).catch(function(){document.getElementById('main').insertAdjacentHTML('afterbegin','<p style="padding:1rem">Could not load language file. Please reload.</p>')})}
function set(l){try{localStorage.setItem('lang',l)}catch(e){}var u=new URL(location);u.searchParams.set('lang',l);history.replaceState(null,'',u);load(l)}
document.querySelectorAll('.langs button').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.lang)})});
var bg=document.querySelector('.burger'),nav=document.getElementById('nav');
bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded',false)});
dialogCloseSetup();
function dialogCloseSetup(){var dlg=document.getElementById('project-dialog');dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()})}
load(pick());
})();