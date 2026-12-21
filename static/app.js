// Extras only: signing in and signing up work without this file.
function enhance() {
  for (const el of document.querySelectorAll('[data-add],[data-remove],[data-print]')) el.hidden = false;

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
