// Extras only: signing in and signing up work without this file.
function enhance() {
  for (const el of document.querySelectorAll('[data-add],[data-remove],[data-print],[data-all],[data-js]')) el.hidden = false;
  document.querySelectorAll('[data-pick]').forEach(tally);

  for (const input of document.querySelectorAll('input[type=password]')) {
    const label = document.createElement('label');
    label.className = 'check';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.addEventListener('change', () => { input.type = box.checked ? 'text' : 'password'; });
    label.append(box, ' Show password');
    input.after(label);
  }
}
enhance();

// "Select everyone" and the running count on the Email people page.
function tally(area) {
  const boxes = [...area.querySelectorAll('[name=to]')], on = boxes.filter((b) => b.checked).length;
  const all = area.querySelector('[data-all] input');
  all.checked = on === boxes.length;
  all.indeterminate = on > 0 && on < boxes.length;
  area.querySelector('[data-count]').textContent = `${on} of ${boxes.length} selected`;
}
document.addEventListener('change', (e) => {
  const area = e.target.closest('[data-pick]');
  if (!area) return;
  if (e.target.closest('[data-all]')) for (const b of area.querySelectorAll('[name=to]')) b.checked = e.target.checked;
  tally(area);
});

document.addEventListener('click', (e) => {
  if (e.target.matches('[data-print]')) window.print();
  if (e.target.matches('[data-add]')) {
    const list = document.getElementById('positions');
    list.append(document.getElementById('posrow').content.cloneNode(true));
    const row = list.lastElementChild;
    row.querySelector('[data-remove]').hidden = false;
    row.querySelector('[name=pos_name]').focus();
  }
  if (e.target.matches('[data-remove]')) e.target.closest('.posrow').remove();
});

// Ignore a second press of the same button.
document.addEventListener('submit', (e) => {
  if (e.target.dataset.sent) return e.preventDefault();
  e.target.dataset.sent = '1';
});
window.addEventListener('pageshow', () => document.querySelectorAll('form').forEach((f) => delete f.dataset.sent));

// Directory pictures: shrink the chosen one here, which also drops hidden details such as where it was taken.
document.addEventListener('change', async (e) => {
  const area = e.target.type === 'file' && e.target.closest('[data-photo]');
  if (!area || !e.target.files[0]) return;
  const save = area.closest('form').querySelector('button'), problem = area.querySelector('[data-problem]');
  save.disabled = true;
  try {
    const picture = await createImageBitmap(e.target.files[0]);
    const scale = Math.min(1, 640 / Math.max(picture.width, picture.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(picture.width * scale));
    canvas.height = Math.max(1, Math.round(picture.height * scale));
    const pen = canvas.getContext('2d');
    pen.fillStyle = '#fff';
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
    const small = canvas.toDataURL('image/jpeg', 0.82);
    area.querySelector('[name=photo]').value = small;
    Object.assign(area.querySelector('[data-preview]'), { src: small, hidden: false });
    const off = area.querySelector('[name=photo_off]');
    if (off) off.checked = false;
    problem.hidden = true;
  } catch {
    e.target.value = '';
    problem.hidden = false;
  }
  save.disabled = false;
});
