// Main interactions: modal booking, form basic validation, dark mode toggle, breathing exercise, Calendly embed, Netlify form
(function(){
  const root = document.documentElement;
  const modeToggle = document.getElementById('modeToggle');
  const variantSelect = document.getElementById('variantSelect');
  const bookBtn = document.getElementById('bookBtn');
  const bookModal = document.getElementById('bookModal');
  const closeModal = document.getElementById('closeModal');
  const cancelBooking = document.getElementById('cancelBooking');
  const bookingForm = document.getElementById('bookingForm');
  const contactForm = document.getElementById('contactForm');
  const clearForm = document.getElementById('clearForm');
  const startBreath = document.getElementById('startBreath');
  const breathOverlay = document.getElementById('breathOverlay');
  const breathCircle = document.getElementById('breathCircle');
  const breathText = document.getElementById('breathText');
  const stopBreath = document.getElementById('stopBreath');
  const loadCalendlyBtn = document.getElementById('loadCalendly');
  const calendlyContainer = document.getElementById('calendlyContainer');

  // Theme variants persisted in localStorage
  function applyVariant(v){
    root.classList.remove('theme-serene','theme-sunset');
    if(v === 'serene') root.classList.add('theme-serene');
    if(v === 'sunset') root.classList.add('theme-sunset');
    try{ localStorage.setItem('calmpath-variant', v); }catch(e){}
  }
  const savedVariant = localStorage.getItem('calmpath-variant') || 'default';
  variantSelect.value = savedVariant;
  applyVariant(savedVariant);
  variantSelect.addEventListener('change', ()=> applyVariant(variantSelect.value));

  // Dark mode persisted
  function setDark(on){
    if(on){ root.classList.add('dark'); modeToggle.textContent = '☀️'; modeToggle.setAttribute('aria-pressed','true'); }
    else{ root.classList.remove('dark'); modeToggle.textContent = '🌙'; modeToggle.setAttribute('aria-pressed','false'); }
    try{ localStorage.setItem('calmpath-dark', on ? '1' : '0'); } catch(e){}
  }
  const preferred = (localStorage.getItem('calmpath-dark') === '1');
  setDark(preferred);
  modeToggle.addEventListener('click', ()=> setDark(!root.classList.contains('dark')));

  // Modal open/close
  function openModal(){
    bookModal.setAttribute('aria-hidden','false');
    bookModal.querySelector('input,select,textarea,button')?.focus();
    document.body.style.overflow = 'hidden';
  }
  function closeModalFn(){
    bookModal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    bookBtn.focus();
  }
  bookBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
  closeModal.addEventListener('click', closeModalFn);
  cancelBooking.addEventListener('click', closeModalFn);
  bookModal.addEventListener('click', (ev) => {
    if(ev.target === bookModal) closeModalFn();
  });

  // Booking form (demo) — validate and show success
  bookingForm.addEventListener('submit', function(e){
    e.preventDefault();
    const f = new FormData(bookingForm);
    const name = f.get('name')?.trim();
    const email = f.get('email')?.trim();
    if(!name || !email){
      alert('Please provide name and email.');
      return;
    }
    alert('Thanks, ' + name + '! A booking link will be emailed to ' + email + ' (demo).');
    bookingForm.reset();
    closeModalFn();
  });

  // Contact form: try Netlify function via fetch; fallback to regular POST
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    if(!contactForm.checkValidity()){
      alert('Please complete all required fields before sending.');
      return;
    }
    const data = {
      name: contactForm.name.value.trim(),
      email: contactForm.email.value.trim(),
      message: contactForm.message.value.trim()
    };
    // POST to Netlify function
    fetch(contactForm.action, {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
    }).then(r => r.json()).then(res => {
      if(res && res.ok){
        alert('Message sent — thanks!');
        contactForm.reset();
      } else {
        alert(res && res.error ? ('Error: ' + res.error) : 'Submission failed. Try again later.');
      }
    }).catch(err => {
      console.error(err);
      alert('Submission failed. If you see this on localhost, deploy to Netlify or configure your function.');
    });
  });
  clearForm.addEventListener('click', () => contactForm.reset());

  // Simple breathing exercise
  let breathInterval = null;
  function startBreathing(){
    breathOverlay.setAttribute('aria-hidden','false');
    breathText.textContent = 'Get ready';
    let phase = 0; // 0 inhale,1 hold,2 exhale
    const phases = [
      {text:'Inhale', scale:1.45, duration:4000},
      {text:'Hold', scale:1.0, duration:4000},
      {text:'Exhale', scale:0.6, duration:4000}
    ];
    function step(){
      const p = phases[phase];
      breathText.textContent = p.text;
      breathCircle.style.transform = `scale(${p.scale})`;
      breathCircle.style.transitionDuration = (p.duration*0.001) + 's';
      phase = (phase + 1) % phases.length;
    }
    step();
    breathInterval = setInterval(step, 4000);
    stopBreath.focus();
    setTimeout(()=> stopBreathing(), 72000);
  }
  function stopBreathing(){
    clearInterval(breathInterval);
    breathInterval = null;
    breathOverlay.setAttribute('aria-hidden','true');
    breathCircle.style.transform = 'scale(1)';
    breathText.textContent = '';
  }
  startBreath.addEventListener('click', (e)=>{ e.preventDefault(); startBreathing(); });
  stopBreath.addEventListener('click', stopBreathing);

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href === '#' || href === '#0') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Load Calendly inline widget when requested. Set CALENDLY_URL in README or update below.
  const CALENDLY_URL = '';
  function loadCalendly(){
    if(!CALENDLY_URL){
      // if not configured, show instructions inside container
      calendlyContainer.style.display = 'block';
      calendlyContainer.innerHTML = '<div style="padding:22px;color:var(--muted)">No Calendly link configured. Add your Calendly URL in README or edit js/main.js to set CALENDLY_URL. Example: https://calendly.com/yourname/15min</div>';
      return;
    }
    calendlyContainer.style.display = 'block';
    calendlyContainer.innerHTML = '';

    // load script if not already
    if(!window.Calendly){
      const s = document.createElement('script'); s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.async = true;
      s.onload = () => {
        window.Calendly.initInlineWidget({url: CALENDLY_URL, parentElement: calendlyContainer});
      };
      document.body.appendChild(s);
    } else {
      window.Calendly.initInlineWidget({url: CALENDLY_URL, parentElement: calendlyContainer});
    }
  }
  loadCalendlyBtn.addEventListener('click', loadCalendly);

  // Accessibility focus outline improvement
  function handleFirstTab(e){ if(e.key === 'Tab'){ document.body.classList.add('user-is-tabbing'); window.removeEventListener('keydown', handleFirstTab); } }
  window.addEventListener('keydown', handleFirstTab);
})();