// Placeholder avatar if a member photo is missing
function fallback(img, label){
  img.onerror = null;
  img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="#1b2130"/>' +
    '<text x="50%" y="54%" font-family="Arial" font-size="46" font-weight="700" fill="#ffb020" text-anchor="middle" dominant-baseline="middle">' + label + '</text></svg>');
}

const lamp = document.getElementById('lamp');
const status = document.getElementById('status');
const ridePanel = document.getElementById('ridePanel');
const parkPanel = document.getElementById('parkPanel');

function setStatus(text, warn){
  status.textContent = text;
  status.classList.remove('warn');
  void status.offsetWidth;
  if(warn) status.classList.add('warn');
}

function setMode(mode){
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.mode === mode));
  ridePanel.classList.toggle('hidden', mode !== 'ride');
  parkPanel.classList.toggle('hidden', mode !== 'park');
  lamp.classList.remove('on');
  setStatus(mode === 'ride' ? 'Ride mode: cruising at steady speed' : 'Park mode: armed and monitoring', false);
}

document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => setMode(t.dataset.mode)));

document.getElementById('btnDecel').onclick = () => { lamp.classList.add('on'); setStatus('Deceleration detected: brake light ON', true); };
document.getElementById('btnCruise').onclick = () => { lamp.classList.remove('on'); setStatus('Ride mode: cruising at steady speed', false); };
document.getElementById('btnTamper').onclick = () => { lamp.classList.add('on'); setStatus('ALERT: movement detected! Sent to owner\u2019s Android device via cloud', true); };
document.getElementById('btnReset').onclick = () => { lamp.classList.remove('on'); setStatus('Park mode: armed and monitoring', false); };

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting) e.target.classList.add('in'); }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
