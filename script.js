// Wedding Invitation Demo
// Author: BlackboxAI

const els = {
  openBtn: document.getElementById('openBtn'),
  openBtnTop: document.getElementById('openBtnTop'),
  inviteCard: document.getElementById('inviteCard'),
  showRsvpBtn: document.getElementById('showRsvpBtn'),

  heartsLayer: document.getElementById('heartsLayer'),
  confettiBurst: document.getElementById('confettiBurst'),

  cdDays: document.getElementById('cdDays'),
  cdHours: document.getElementById('cdHours'),
  cdMins: document.getElementById('cdMins'),
  cdSecs: document.getElementById('cdSecs'),

  rsvpForm: document.getElementById('rsvpForm'),
  rsvpModal: document.getElementById('rsvpModal'),
  rsvpSummary: document.getElementById('rsvpSummary'),
  rsvpToast: document.getElementById('rsvpToast'),
  rsvpToastBody: document.getElementById('rsvpToastBody'),
};

const RSVP_WEDDING_DATETIME = new Date('2026-02-14T17:30:00');

function pad2(n){ return String(n).padStart(2,'0'); }

function startCountdown(){
  const tick = () => {
    const now = new Date();
    const diff = RSVP_WEDDING_DATETIME.getTime() - now.getTime();

    if (diff <= 0){
      els.cdDays.textContent = '00';
      els.cdHours.textContent = '00';
      els.cdMins.textContent = '00';
      els.cdSecs.textContent = '00';
      return;
    }

    const totalSeconds = Math.floor(diff/1000);
    const days = Math.floor(totalSeconds/86400);
    const hours = Math.floor((totalSeconds%86400)/3600);
    const mins = Math.floor((totalSeconds%3600)/60);
    const secs = totalSeconds%60;

    els.cdDays.textContent = pad2(days);
    els.cdHours.textContent = pad2(hours);
    els.cdMins.textContent = pad2(mins);
    els.cdSecs.textContent = pad2(secs);
  };

  tick();
  setInterval(tick, 1000);
}

function triggerConfetti(){
  if (!els.confettiBurst) return;
  els.confettiBurst.classList.remove('confetti-on');
  // Reflow to restart animation
  // eslint-disable-next-line no-unused-expressions
  els.confettiBurst.offsetHeight;
  els.confettiBurst.classList.add('confetti-on');
}

function openInvitation(){
  if (!els.inviteCard) return;
  els.inviteCard.classList.add('open');
  triggerConfetti();

  // Make hearts a little more alive when opening
  for (let i = 0; i < 8; i++) {
    spawnHeart(true);
  }
}

function spawnHeart(nearCenter = false){
  if (!els.heartsLayer) return;
  const heart = document.createElement('div');
  heart.className = 'fheart';

  const glyphs = ['❤','💗','🩷','💖'];
  const g = glyphs[Math.floor(Math.random()*glyphs.length)];
  heart.textContent = g;

  const size = Math.floor(12 + Math.random()*18);
  heart.style.fontSize = size + 'px';

  const left = nearCenter
    ? (50 + (Math.random()*30 - 15))
    : (Math.random()*100);

  const duration = (4.5 + Math.random()*4.5);
  const delay = Math.random()*1.2;

  heart.style.left = left + 'vw';
  heart.style.top = (110 + Math.random()*10) + 'vh';
  heart.style.animationDuration = duration + 's';
  heart.style.animationDelay = delay + 's';

  // Color vibe via opacity
  heart.style.opacity = String(0.35 + Math.random()*0.55);

  els.heartsLayer.appendChild(heart);

  // Cleanup after animation
  setTimeout(() => heart.remove(), (duration + delay + 0.6)*1000);
}

function seedHearts(){
  if (!els.heartsLayer) return;
  const count = 14;
  for (let i = 0; i < count; i++) spawnHeart(false);
}

function scrollToRsvp(){
  const target = document.getElementById('rsvpSection');
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function formatAttending(attending){
  return attending === 'yes' ? 'Yes, I will be there ✨' : 'Can’t make it 💔';
}

function attachEvents(){
  els.openBtn?.addEventListener('click', () => {
    openInvitation();
    scrollToRsvp();
  });

  els.openBtnTop?.addEventListener('click', () => {
    openInvitation();
    scrollToRsvp();
  });

  els.showRsvpBtn?.addEventListener('click', () => {
    openInvitation();
    scrollToRsvp();
  });

  // RSVP
  els.rsvpForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const form = new FormData(els.rsvpForm);
    const name = String(form.get('name') || '').trim();
    const guests = Number(form.get('guests') || 1);
    const attending = String(form.get('attending') || 'yes');
    const note = String(form.get('note') || '').trim();

    const summary = `\n` +
      `<div><strong>Name:</strong> ${escapeHtml(name || 'Guest')}</div>` +
      `<div class="mt-1"><strong>Guests:</strong> ${Number.isFinite(guests) ? guests : 1}</div>` +
      `<div class="mt-1"><strong>Status:</strong> ${formatAttending(attending)}</div>` +
      (note ? `<div class="mt-2"><strong>Message:</strong> ${escapeHtml(note)}</div>` : '');

    els.rsvpSummary.innerHTML = summary;

    const modal = bootstrap.Modal.getOrCreateInstance(els.rsvpModal);
    modal.show();

    // Toast
    if (els.rsvpToast) {
      els.rsvpToastBody.textContent = `Thanks, ${name || 'friend'}! RSVP saved (demo). 💗`;
      const toast = bootstrap.Toast.getOrCreateInstance(els.rsvpToast, { delay: 2800 });
      toast.show();
    }

    // Little confetti
    triggerConfetti();
  });
}

function escapeHtml(str){
  return String(str)
    .replaceAll('&','&amp;')
    .replaceAll('<','<')
    .replaceAll('>','>')
    .replaceAll('"','"')
    .replaceAll("'",'&#039;');
}

// Boot
seedHearts();
startCountdown();
attachEvents();

