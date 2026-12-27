document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('booking-form');
  const confirmBox = document.getElementById('confirm');
  const confirmText = document.getElementById('confirm-text');
  const note = document.getElementById('form-note');
  const svcSelect = document.getElementById('f-service');
 
  const setErr = (key, msg) => {
    const el = form.querySelector(`[data-err="${key}"]`);
    el.textContent = msg || '';
    const input = form.querySelector(`[name="${key}"]`);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
 
  const clearErrors = () => ['name','phone','date','service','message'].forEach(k => setErr(k, ''));
 
  form.addEventListener('input', e => {
    const name = e.target.name;
    if (name) setErr(name, '');
    confirmBox.classList.add('hidden');
  });
 
  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const service = form.service.value;
    const message = form.message.value.trim();
    let ok = true;
 
    if (name.length < 2) { setErr('name', 'Please enter your full name.'); ok = false; }
    if (!/^[\d\s()+.-]{7,}$/.test(phone)) { setErr('phone', 'Enter a valid phone number.'); ok = false; }
    if (!date) { setErr('date', 'Please pick a preferred date.'); ok = false; }
    else if (date < new Date().toISOString().slice(0,10)) { setErr('date', 'Date cannot be in the past.'); ok = false; }
    if (!service) { setErr('service', 'Please choose a service.'); ok = false; }
    if (message.length < 10) { setErr('message', 'Tell us a little about the job (10+ characters).'); ok = false; }
 
    if (!ok) { note.textContent = 'Please fix the highlighted fields.'; return; }
 
    note.textContent = '';
    confirmText.textContent = `Thanks, ${name.split(' ')[0]} — we got your ${service.toLowerCase()} request for ${new Date(date + 'T00:00').toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' })}. A confirmation call is on the way.`;
    confirmBox.classList.remove('hidden');
    confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
 
  document.querySelectorAll('.svc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      svcSelect.value = btn.dataset.service;
      setErr('service', '');
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      svcSelect.focus({ preventScroll: true });
    });
  });
 
  if (window.lucide) lucide.createIcons();
});
