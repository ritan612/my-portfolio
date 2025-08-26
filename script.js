// ---------- CONFIG ----------
const CV_LINK = "https://drive.google.com/file/d/1jgzUbQgqgxXI4vwKqbqYhPyKl6NxzYvc/view?usp=sharing";
document.getElementById('open-cv').href = CV_LINK;

// ---------- Typing effect ----------
const typingEl = document.getElementById('typing');
const phrases = [
  "Computer Science Graduate • Web Developer",
  "Angular & React • Database Enthusiast",
  "Building Practical Solutions • Continuous Learner"
];
let pIndex = 0, cIndex = 0, forward = true;
function tick() {
  const phrase = phrases[pIndex];
  typingEl.textContent = phrase.slice(0, cIndex);
  if (forward) {
    cIndex++;
    if (cIndex > phrase.length) { forward = false; setTimeout(tick, 900); return; }
  } else {
    cIndex--;
    if (cIndex < 0) { forward = true; pIndex = (pIndex+1) % phrases.length; setTimeout(tick, 200); return; }
  }
  setTimeout(tick, forward ? 36 : 18);
}
tick();

// ---------- Show More toggles ----------
document.querySelectorAll('.toggle-more').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const card = btn.closest('.project-card');
    const more = card.querySelector('.more');
    const open = more.classList.toggle('open');
    more.setAttribute('aria-hidden', !open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? "Show Less" : "Show More";
  });
});

// ---------- Modal for certificates & project preview ----------
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const modalTitle = document.getElementById('modal-title');
document.getElementById('modal-close')?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e)=>{ if(e.target===modal) closeModal() });

document.querySelectorAll('.cert-card').forEach(card=>{
  card.addEventListener('click', ()=>{
    const src = card.getAttribute('data-full') || card.querySelector('img').src;
    const title = card.querySelector('.cert-title').textContent;
    openModal(title, `<img src="${src}" alt="${title}" style="max-width:100%; height:auto; display:block; margin:0 auto;"/>`);
  });
});

function openModal(title, html){
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
}
function closeModal(){
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
  modalBody.innerHTML = '';
}

// ---------- Project demo & code buttons ----------
document.querySelectorAll('.btn-demo, .btn-code').forEach(el=>{
  el.addEventListener('click', (e)=>{
    const href = el.getAttribute('href');
    // If href is set and not just '#', always open in new tab
    if (href && href !== '#') {
      e.preventDefault();
      window.open(href, '_blank');
      return;
    }
    // Otherwise, use data-demo or data-code
    const demo = el.dataset.demo || el.dataset.code;
    if(demo && demo !== '#') {
      e.preventDefault();
      window.open(demo, '_blank');
    } else {
      e.preventDefault();
      openModal('Info', '<div style="color:var(--muted); text-align:center; padding:20px">Demo/Code link not set yet. Replace this with the actual URL when available.</div>');
    }
  });
});

// ---------- Animated skill bars ----------
function animateProgress() {
  document.querySelectorAll('.progress > i').forEach(i=>{
    const w = i.style.width;
    i.style.width = '0';
    setTimeout(()=> i.style.width = w, 80);
  });
}
animateProgress();
const skillsSection = document.getElementById('skills');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) animateProgress();
  });
}, {threshold:0.25});
io.observe(skillsSection);

// ---------- Copy email helper ----------
document.getElementById('copy-email')?.addEventListener('click', ()=>{
  const txt = 'ritanassar2004@gmail.com';
  navigator.clipboard?.writeText(txt).then(()=>{
    const btn = document.getElementById('copy-email');
    btn.classList.add('copied');
    btn.title = 'Email copied';
    setTimeout(()=>{ btn.classList.remove('copied'); btn.title='Copy email to clipboard' }, 1500);
  });
});
function copyEmail(){
  navigator.clipboard?.writeText('ritanassar2004@gmail.com').then(()=> alert('Email copied to clipboard'));
}

// ---------- Contact form ----------
function openMailClient(e){
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();
  const subject = encodeURIComponent('Portfolio contact from ' + name);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:ritanassar2004@gmail.com?subject=${subject}&body=${body}`;
}

// ---------- Smooth scroll ----------
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
