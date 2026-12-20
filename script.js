/**
 * ==========================================================================
 * SAURAV ARORA — Portfolio Scripts
 * High-performance, clean JavaScript for UI micro-interactions & simulator
 * ==========================================================================
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. SCROLL PROGRESS BAR
     -------------------------------------------------------------------------- */
  const scrollProgressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && scrollProgressBar) {
      const progress = (window.scrollY / totalHeight) * 100;
      scrollProgressBar.style.width = `${progress}%`;
    }
  }, { passive: true });

  /* --------------------------------------------------------------------------
     4. HEADER SCROLL & ACTIVE LINK SPY
     -------------------------------------------------------------------------- */
  const header = document.querySelector('[data-header]');
  const backToTopBtn = document.querySelector('[data-go-top]');
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const pageSections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (header) {
      if (scrollY > 35) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // ScrollSpy
    pageSections.forEach(section => {
      const top = section.offsetTop - 140;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const activeLink = document.querySelector(`.navbar-link[href="#${id}"]`);

      if (activeLink) {
        if (scrollY >= top && scrollY < top + height) {
          activeLink.classList.add('active');
        } else {
          activeLink.classList.remove('active');
        }
      }
    });
  }, { passive: true });


  /* --------------------------------------------------------------------------
     5. MOBILE NAV DRAWER
     -------------------------------------------------------------------------- */
  const navToggleBtn = document.querySelector('[data-nav-toggle]');
  const navbar = document.querySelector('[data-navbar]');

  if (navToggleBtn && navbar) {
    const toggleNavigation = () => {
      navToggleBtn.classList.toggle('active');
      navToggleBtn.setAttribute('aria-expanded', navbar.classList.toggle('open'));
      if(navbar.classList.contains('open'))navLinks[0].focus();
    };

    document.addEventListener('keydown', e => {
      if(e.key==='Escape' && navbar.classList.contains('open')) {toggleNavigation();navToggleBtn.focus();}
    });
    navToggleBtn.addEventListener('click', toggleNavigation);

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navbar.classList.contains('open')) {
          toggleNavigation();
        }
      });
    });
  }


  /* --------------------------------------------------------------------------
     6. THEME TOGGLE (DARK / LIGHT)
     -------------------------------------------------------------------------- */
  const themeBtn = document.querySelector('[data-theme-btn]');

  const applyTheme = (themeName) => {
    document.body.classList.remove('dark_theme', 'light_theme');
    document.body.classList.add(themeName);
  };

  let storedTheme = 'dark_theme'; try {storedTheme = localStorage.getItem('saurav_portfolio_theme') || storedTheme} catch {}
  applyTheme(storedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.body.classList.contains('dark_theme');
      const nextTheme = isDark ? 'light_theme' : 'dark_theme';
      applyTheme(nextTheme);
      try {localStorage.setItem('saurav_portfolio_theme', nextTheme)} catch {}
    });
  }


  const simTabs = document.querySelectorAll('[data-sim-tab]');
  const simViews = {
    fintech: document.getElementById('view-fintech'),
    wellbeing: document.getElementById('view-wellbeing'),
    ai: document.getElementById('view-ai'),
    mobility: document.getElementById('view-mobility')
  };

  const switchSimulatorApp = (appName) => {
    simTabs.forEach(tab => {
      const target = tab.getAttribute('data-sim-tab');
      tab.setAttribute('aria-pressed',target===appName);
      tab.classList.toggle('active', target === appName);
    });

    Object.keys(simViews).forEach(key => {
      if (simViews[key]) {
        simViews[key].classList.toggle('active', key === appName);
      }
    });
  };

  simTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetApp = tab.getAttribute('data-sim-tab');
      switchSimulatorApp(targetApp);
    });
  });

  // Buttons in Flagship section that trigger simulator
  const simTriggerButtons = document.querySelectorAll('.trigger-simulator-btn');
  simTriggerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-target-tab');
      switchSimulatorApp(targetTab);

      // Scroll smoothly to simulator on mobile
      const simulatorEl = document.querySelector('.simulator-wrapper');
      if (simulatorEl) {
        simulatorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      showToast(`Switched phone preview to ${targetTab.toUpperCase()}`);
    });
  });


  /* --------------------------------------------------------------------------
     9. TOAST NOTIFICATIONS & COPY EMAIL / PHONE
     -------------------------------------------------------------------------- */
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  };

  const copyButtons = document.querySelectorAll('[data-copy]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const text = btn.getAttribute('data-copy');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(`Copied ${text} to clipboard!`);
        }).catch(() => {
          showToast(text);
        });
      } else {
        showToast(text);
      }
    });
  });


  /* --------------------------------------------------------------------------
     10. PROJECT CATEGORY FILTERS
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card:not([hidden])');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedFilter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (selectedFilter === 'all' || category === selectedFilter || card.dataset.visibility === selectedFilter || card.dataset.role === selectedFilter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  /* --------------------------------------------------------------------------
     11. ANIMATED METRICS NUMBER COUNTERS
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});

// Enhance the original form control while keeping its value for form submission.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('details').forEach(panel=>{
  const summary=panel.querySelector('summary');
  let animation, expanding, fallback;
  summary.addEventListener('click',event=>{
    if(reduceMotion.matches || !panel.animate)return;
    event.preventDefault();
    const start=panel.getBoundingClientRect().height;
    expanding=animation?!expanding:!panel.open;
    clearTimeout(fallback);
    if(animation){animation.onfinish=null;animation.cancel()}
    panel.open=true;
    panel.classList.toggle('collapsing',!expanding);
    const end=expanding?panel.getBoundingClientRect().height:summary.offsetHeight+panel.offsetHeight-panel.clientHeight;
    panel.style.overflow='hidden';
    animation=panel.animate([{height:start+'px'},{height:end+'px'}],{
      duration:panel.classList.contains('more-projects')?380:245,
      easing:'cubic-bezier(.22,.76,.22,1)'
    });
    const motion=animation;
    const settle=()=>{
      if(animation!==motion)return;
      clearTimeout(fallback);
      motion.onfinish=null;
      motion.cancel();
      panel.open=expanding;
      panel.style.overflow='';
      panel.classList.remove('collapsing');
      animation=null;
    };
    animation.onfinish=settle;
    // Keep native disclosure state in sync even if a background tab pauses animation frames.
    fallback=setTimeout(settle,Number(animation.effect.getTiming().duration)+45);
  });
});
function picker(host, name, labels, onPick, initial=0) {
  const root = document.createElement('div');
  root.className='picker';
  root.innerHTML='<button type="button" class="pick" aria-expanded="false"><span></span><i></i></button><div class="choices" hidden></div>';
  host.append(root);
  const trigger=root.firstElementChild, list=root.lastElementChild;
  list.id=name+'-choices';
  trigger.id=name+'-trigger';
  trigger.setAttribute('aria-controls', list.id);
  let current=initial;
  let popupMotion;
  function close(){
    if(list.hidden || list.inert)return;
    popupMotion?.cancel();
    list.inert=true;
    if(reduceMotion.matches || !list.animate)list.hidden=true;
    else{
      popupMotion=list.animate([{opacity:1},{opacity:0,transform:'scale(.98)'}],{duration:130,easing:'ease-in'});
      popupMotion.onfinish=()=>{if(list.inert)list.hidden=true};
    }
    trigger.setAttribute('aria-expanded','false');
  }
  function update(index){
    current=index;
    trigger.firstElementChild.textContent=labels[index];
    trigger.setAttribute('aria-label',name+', '+labels[index]);
    Array.from(list.children).forEach((item,i)=>item.setAttribute('aria-pressed',i===index));
  }
  labels.forEach((label,i)=>{
    const item=document.createElement('button');
    item.type='button';
    item.textContent=label;
    item.onclick=()=>{update(i);close();trigger.focus({preventScroll:true});onPick(i)};
    list.append(item);
  });
  update(initial);
  function open(){
    popupMotion?.cancel();
    list.inert=false;
    list.hidden=false;
    if(!reduceMotion.matches && list.animate)popupMotion=list.animate(
      [{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'scale(1)'}],
      {duration:190,easing:'ease-out'});
    trigger.setAttribute('aria-expanded','true');
    const rect=trigger.getBoundingClientRect();
    const below=innerHeight-rect.bottom-20, above=rect.top-95;
    list.classList.toggle('above',below<list.scrollHeight && above>below);
    list.style.maxHeight=Math.max(110,Math.min(340,Math.max(above,below)))+'px';
    list.children[current].focus({preventScroll:true});
    list.children[current].scrollIntoView({block:'nearest',behavior:'instant'});
  }
  trigger.onclick=()=>list.hidden||list.inert?open():close();
  root.addEventListener('keydown',e=>{
    if(e.key==='Escape'){close();trigger.focus();return}
    const items=Array.from(list.children);
    const i=items.indexOf(e.target);
    const target={ArrowDown:(i+1)%items.length,ArrowUp:(i+items.length-1)%items.length,Home:0,End:items.length-1}[e.key];
    if(target===undefined)return;
    e.preventDefault();
    if(list.hidden||list.inert)open();else items[target].focus();
  });
  document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))close()});
  root.addEventListener('focusout',e=>{if(e.relatedTarget && !root.contains(e.relatedTarget))close()});
  window.addEventListener("orientationchange",close);
  return update;
}
const subject=document.querySelector('#form-subject');
const syncSubject=picker(subject.parentElement,'Subject',Array.from(subject.options,o=>o.text),i=>{
  subject.selectedIndex=i;
  subject.dispatchEvent(new Event('change',{bubbles:true}));
},subject.selectedIndex);
subject.hidden=true;
subject.labels[0].htmlFor='Subject-trigger';
window.addEventListener('pageshow',()=>syncSubject(subject.selectedIndex));
const filters=Array.from(document.querySelectorAll('.filter-btn'));
const compact=document.createElement('div');
compact.className='compact';
filters[0].parentElement.before(compact);
const syncCategory=picker(compact,'Category',filters.map(f=>f.textContent),i=>filters[i].click());
filters.forEach((f,i)=>{
  f.setAttribute('aria-pressed',i===0);
  f.addEventListener('click',()=>{
    syncCategory(i);
    filters.forEach(b=>b.setAttribute('aria-pressed',b===f));
  });
});
const menu=document.querySelector('[data-navbar]');
const toggle=document.querySelector('[data-nav-toggle]');
toggle.setAttribute('aria-expanded','false');
toggle.setAttribute('aria-controls',menu.id='sections');
document.addEventListener('click',e=>{
  if(menu.classList.contains('open')&&!menu.contains(e.target)&&!toggle.contains(e.target)) toggle.click();
});
window.matchMedia('(max-width:1040px)').addEventListener('change',()=>{
  if(menu.classList.contains('open'))toggle.click();
});

// Each entry follows the order of the gallery.
const cases = [
['One app, three workflows','A customer paying an EMI needs a different home screen from a dealer entering a lead or an employee tracking collections.','I used role-based access in a single Flutter codebase. BLoC manages screen state and REST APIs connect loan data, payment records and documents. I built native home screen widgets and quick links in Kotlin for Android and Swift for iOS.','Dealers can submit leads, employees can track collections, and customers can pay an EMI or download an agreement.'],
 ['A family dashboard for learning','Parents need to follow several children without mixing their quiz results. Arabic readers also need the whole experience to work from right to left.','I used Provider to manage Flutter state and wrote Firebase Cloud Functions in Node.js for learning progress and purchases. I adapted the interface for Arabic layouts.','Parents can switch between children and follow individual progress as quizzes are completed.'],
 ['Connecting Flutter to Android','A parental control screen alone cannot enforce restrictions outside its own app.','I connected Flutter to native Kotlin services through platform channels. I integrated Google Maps for location updates and wrote Firebase Cloud Functions in Node.js for subscriptions.','Parents can manage app and website restrictions and view live location in the same app.'],
 ['Focus sessions that fit a routine','A short study session and a recurring restriction need different controls.','I built three modes in Flutter and stored settings locally with Hive. I wrote Firebase Cloud Functions in Node.js to manage subscriptions.','Users can choose a focus session, a scheduled lock or a full block.'],
 ['Turning a conversation into a calendar event','Scheduling by voice needs both a live conversation and a way to interpret the event details.','I integrated Vapi for voice calls and the ChatGPT API for interpreting scheduling requests. The app passes the event details to the calendar.','Users can schedule an event by typing or speaking.'],
 ['Following a ride from pickup to payment','Riders need to see an approaching driver and pay without switching between apps.','I combined Firebase sign-in with live map updates and route calculation in Google Maps. Stripe handles the payment step.','A customer can book a ride, follow the driver and pay in one flow.'],
 ['Product discovery and checkout','Shoppers need a simple way to find relevant product trials and deals.','I connected the Flutter catalog to REST APIs, built combined filters and integrated PayPal, Stripe and Klarna for checkout. I wrote native code in Kotlin for Android and Swift for iOS to track Facebook and TikTok app events and integrate Meta Ads.','Customers can explore offers, narrow their search and pay for their selection.'],
 ['Linking appointments and billing','A clinic booking needs to connect a service, a doctor and an available time.','I used REST APIs to retrieve appointment data and integrated calendar sync and Stripe authorization.','Patients can choose a service and appointment slot, then complete payment.'],
 ['Keeping a cart through a dropped connection','A loss of connectivity during an order should not erase a customer’s selection.','I stored the cart locally in SQLite and synced it when connectivity returned. Stripe handles checkout.','Shoppers can keep their cart offline and finish the order when back online.'],
 ['Video guidance during a workout','People following a routine need to check an exercise without leaving their workout.','I integrated video playback into the Flutter exercise catalog and used Firebase for account access.','Users can watch demonstrations and track their daily sets in the same app.']
];
cases.push([
  'One roadside request, three roles',
  'A stranded driver needs a quote and a way to see where help is. Providers need to know which bid won before starting work. If a charge is disputed, an admin needs to review the request and payment together.',
  '<strong>Customer</strong> — Drivers request a service, compare bids and accept an offer. Live tracking shows the provider’s location, and live chat lets both sides agree on a pickup point.</p><p><strong>Service provider</strong> — Providers review open requests and submit custom quotes. Once a customer accepts a bid, the provider can start the job and mark it complete.</p><p><strong>Admin</strong> — Admins manage accounts, monitor requests, review transactions and reports, and resolve disputes without leaving the app.',
  'For a tow, the driver can track the approaching truck and send a landmark in chat. Once the provider completes the job, the driver can revisit it in request history and an admin can investigate any payment issue.'
]);
const gallery=[...document.querySelectorAll('.project-card')];
const study=document.querySelector('#study');
const detail=study.querySelector('#detail');
const controls=study.querySelectorAll('footer button');
let sequence=[],cursor=0;
const titleFor=i=>gallery[i].querySelector('h3').textContent;
function renderStudy(){
  const i=sequence[cursor];
  const [headline,problem,build,result]=cases[i];
  study.querySelector('#position').textContent='CASE STUDY   /   '+(cursor+1)+' OF '+sequence.length;
  detail.innerHTML='<h2 id="study-title"></h2><p class="lead">'+headline+'</p><h3>Challenge</h3><p>'+problem+'</p><h3>Implementation</h3><p>'+build+'</p><h3>User outcome</h3><p>'+result+'</p>';
  detail.firstChild.textContent=titleFor(i);
  detail.querySelector('.lead').after(gallery[i].querySelector('.contribution').content.cloneNode(true));
  if(gallery[i].hidden) detail.append(gallery[i].querySelector('.project-card-features').cloneNode(true));
  detail.append(gallery[i].querySelector('.integrations').cloneNode(true));
  detail.append(gallery[i].querySelector('.project-card-tags').cloneNode(true));
  study.querySelector('footer').hidden=sequence.length===1;
  const status=gallery[i].querySelector('.stage').cloneNode(true);
  detail.prepend(status);
  const stores=gallery[i].querySelector('.stores');
  if(stores) detail.append(stores.cloneNode(true));
  detail.scrollTop=0;
}
function launch(i,indices){
  sequence=indices.filter(n=>cases[n]);
  cursor=sequence.indexOf(i);
  renderStudy();
  study.showModal();
}
// Match featured cards by name so adding another case does not change the grouping.
const releases = new Map([...document.querySelectorAll('.release-copy')].map(el=>[el.querySelector('h3').textContent.trim(),el]));
const featured = gallery.map((_,i)=>i).filter(i=>releases.has(titleFor(i))).sort((a,b)=>[...releases.keys()].indexOf(titleFor(a))-[...releases.keys()].indexOf(titleFor(b)));
document.getElementById('other-count').textContent=gallery.length-featured.length;
const moreProjects=document.querySelector('.more-projects');
function expandLinkedProjects(){
  if(location.hash==='#projects')moreProjects.open=true;
}
expandLinkedProjects();
window.addEventListener('hashchange',expandLinkedProjects);
document.querySelectorAll('a[href="#projects"]').forEach(link=>link.addEventListener('click',()=>moreProjects.open=true));
gallery.forEach((card,i)=>{
  if(!cases[i])return;
  const button=document.createElement('button');
  button.className='read-study';
  button.textContent='View case study →';
  button.setAttribute('aria-label','View case study for '+titleFor(i));
  const release=releases.get(titleFor(i));
  if(release){
    card.hidden=true;
    button.onclick=()=>launch(i,featured);
    release.append(button);
  }else{
    button.onclick=()=>launch(i,gallery.map((_,n)=>n).filter(n=>cases[n] && !gallery[n].hidden && !gallery[n].classList.contains('hidden')));
    card.append(button);
  }
});
controls.forEach((b,i)=>b.onclick=()=>{
  cursor=(cursor+(i?1:-1)+sequence.length)%sequence.length;
  renderStudy();
});
study.querySelector('header button').onclick=()=>study.close();
study.addEventListener('click',e=>{
  const r=study.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)study.close();
});

// Compact, locally rendered technology marks.
const tech=[
 ['Flutter','<path fill="#54c5f8" d="M2 13L13 2H22L6.5 17.5ZM8 19L16 11H24L12 23Z"/><path fill="#1474b5" d="M8 19L12 15L20 23H12Z"/>',[0,1,2,3,4,5,6,7,8,9]],
 ['Dart','<path fill="#54c5f8" d="M1 9L10 1H14L23 10V20L20 23H10L1 14Z"/><path fill="#0877b7" d="M2 6L16 20H7L2 15ZM7 5H17L22 10V20Z"/>',[0,1,2,3,4,5,6,7,8,9]],
 ['Kotlin','<defs><linearGradient id="k"><stop stop-color="#ff6745"/><stop offset="1" stop-color="#943aff"/></linearGradient></defs><path fill="url(#k)" d="M2 2H22L12 12L22 22H2Z"/>',[0,2,6]],
 ['Swift','<rect width="24" height="24" rx="6" fill="#f56732"/><text x="12" y="17" font-size="13" font-weight="bold" text-anchor="middle" fill="white">S</text>',[0,6]],
 ['Node.js','<rect width="24" height="24" rx="6" fill="#489554"/><text x="12" y="17" font-size="13" font-weight="bold" text-anchor="middle" fill="white">JS</text>',[1, 2, 3]],
 ['PayPal','<rect width="24" height="24" rx="6" fill="#265ac6"/><text x="12" y="17" font-size="13" font-weight="bold" text-anchor="middle" fill="white">P</text>',[6]],
 ['Klarna','<rect width="24" height="24" rx="6" fill="#a64479"/><text x="12" y="17" font-size="13" font-weight="bold" text-anchor="middle" fill="white">K</text>',[6]],
 ['Firebase','<path fill="#ff9800" d="M3 19L6 1L11 10L14 5L21 19L12 23Z"/><path fill="#ffca28" d="M3 19L19 3L21 19L12 23Z"/>',[1,2,3,4,5,6,7,9]],
 ['Stripe','<path fill="#9180ff" d="M19 3C13 0 5 2 5 8C5 15 14 13 14 16C14 18 9 18 5 15V21C12 24 20 22 20 16C20 9 11 11 11 8C11 6 16 7 19 9Z"/>',[5,6,7,8]]
];
const stack=document.querySelector('#stack');
const examples=document.createElement('div');
examples.className='examples';
examples.setAttribute('aria-live','polite');
stack.after(examples);
tech.forEach(([name,mark,indices],i)=>{
  const pick=document.createElement('button');
  pick.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+mark+'</svg>'+name;
  pick.onclick=()=>{
    [...stack.children].forEach(el=>el.setAttribute('aria-pressed',el===pick));
    examples.replaceChildren();
    indices.forEach(n=>{

      const b=document.createElement('button');
      b.textContent=titleFor(n)+' →';
      b.onclick=()=>launch(n,indices);
      examples.append(b);
    });
  };
  stack.append(pick);
});
stack.children[0].click();

const form=document.querySelector('#contact-form');
const feedback=document.querySelector('#feedback');
const send=form.querySelector('[type=submit]');
const fields=[...form.querySelectorAll('input,textarea')];
const subjectButton=form.querySelector('.pick');
const normalLabel=send.innerHTML;
function validate(field){
  const value=field.value.trim();
  let error='';
  if(field.required&&!value)error={name:'Enter your name.',email:'Enter your email address.',message:'Write a message.'}[field.name];
  else if(field.name==='email' && (field.validity.typeMismatch||!/^[^@\s]+@[^@\s]+\.[^@\s.]+$/.test(value)))error='Use an email address like name@example.com.';
  else if(field.name==='phone' && value && (!/^\+?[\d ()-]+$/.test(value)||!/^\d{7,15}$/.test(value.replace(/\D/g,''))))error='Enter 7–15 digits, including the country code, or leave this blank.';
  const hint=document.getElementById(field.id+'-error');
  field.setAttribute('aria-invalid',String(Boolean(error)));
  hint.textContent=error;
  hint.hidden=!error;
  return !error;
}
for(const field of fields){
  const hint=document.createElement('span');
  hint.id=field.id+'-error';
  hint.className='field-error';
  hint.hidden=true;
  field.after(hint);
  field.setAttribute('aria-describedby',hint.id);
  field.addEventListener('blur',()=>validate(field));
  field.addEventListener('input',()=>{
    if(field.hasAttribute('aria-invalid'))validate(field);
    if(!send.disabled)feedback.textContent='';
  });
}
form.noValidate=true;
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(send.disabled)return;
  const invalid=fields.filter(field=>!validate(field));
  if(invalid.length){
    feedback.dataset.state='error';
    feedback.textContent='Please check the highlighted fields.';
    invalid[0].focus();
    return;
  }
  const payload=new FormData(form);
  fields.forEach(field=>payload.set(field.name,field.value.trim()));
  payload.set('subject',subject.selectedOptions[0].textContent);
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  send.disabled=subjectButton.disabled=true;
  fields.forEach(field=>field.readOnly=true);
  send.setAttribute('aria-busy','true');
  send.textContent='Sending…';
  feedback.textContent='';
  try{
    const response=await fetch(form.action,{method:'POST',body:payload,headers:{Accept:'application/json'},signal:controller.signal});
    const result=await response.json();
    if(!response.ok||!result||result.errors?.length||result.error||result.ok===false)throw Error();
    form.reset();
    fields.forEach(field=>field.removeAttribute('aria-invalid'));
    syncSubject(subject.selectedIndex);
    feedback.dataset.state='success';
    feedback.textContent='Thank you! Your message was submitted.';
  }catch{
    feedback.dataset.state='error';
    feedback.textContent='Submission unconfirmed. Your draft is saved on this page. Try again or ';
    const email=document.createElement('a');
    email.textContent='open your email app';
    email.href='mailto:officialsourav2304@gmail.com?subject='+encodeURIComponent(payload.get('subject'))+'&body='+encodeURIComponent(payload.get('message')+'\n\n'+payload.get('name')+'\n'+payload.get('email')+'\n'+payload.get('phone'));
    feedback.append(email,'.');
  }finally{
    clearTimeout(timeout);
    send.disabled=subjectButton.disabled=false;
    send.removeAttribute('aria-busy');
    send.innerHTML=normalLabel;
    fields.forEach(field=>field.readOnly=false);
  }
});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
  const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(isIntersecting){
      target.animate([{opacity:.65,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:370,easing:'ease-out'});
      reveal.unobserve(target);
    }
  }));
  document.querySelectorAll('.section-header,.timeline-card,.project-card').forEach(el=>reveal.observe(el));
}

for(const img of document.querySelectorAll('.poster img')){
  const show=()=>{if(img.naturalWidth)img.parentElement.classList.add('loaded')};
  img.addEventListener('load',show);
  if(img.complete)show();
}
