// Adres, na który trafiają wiadomości z formularza. Dopóki jest pusty,
// formularz jest wyłączony. Składany z części, żeby utrudnić zbieranie
// adresu przez automaty: ['kontakt', 'example.pl'] daje kontakt@example.pl.
const CONTACT = ['groby.miejsca.pamieci', 'proton.me'];

const form = document.getElementById('contact-form');
const pending = document.getElementById('contact-pending');
const address = CONTACT[0] && CONTACT[1] ? CONTACT.join('@') : '';

if (!address) {
  pending.hidden = false;
  form.querySelector('button').disabled = true;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!address) return;
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const body = String(data.get('message') || '').trim() + (name ? '\n\n' + name : '');
  const subject = 'Groby – miejsce spoczynku: ' + data.get('topic');
  // Strona niczego nie wysyła: przekazujemy gotową wiadomość do programu
  // pocztowego odwiedzającego.
  window.location.href =
    'mailto:' + address +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);
});
