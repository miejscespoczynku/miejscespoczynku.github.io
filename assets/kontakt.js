// Adres, na który trafiają wiadomości; ten sam jest wpisany w kontakt.html.
const ADDRESS = 'groby.miejsca.pamieci@proton.me';

const form = document.getElementById('contact-form');
const copyStatus = document.getElementById('copy-status');

// Przyciski działają tylko z JavaScriptem, więc dopiero on je pokazuje.
form.hidden = false;
document.getElementById('copy-address').hidden = false;

function message() {
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  return {
    subject: 'Groby – miejsce spoczynku: ' + data.get('topic'),
    body: String(data.get('message') || '').trim() + (name ? '\n\n' + name : ''),
  };
}

async function copy(text, done) {
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = done;
  } catch {
    copyStatus.textContent =
      'Nie udało się skopiować. Zaznacz tekst i skopiuj go ręcznie.';
  }
}

document.getElementById('copy-address').addEventListener('click', () => {
  copy(ADDRESS, 'Skopiowano adres.');
});

document.getElementById('copy-message').addEventListener('click', () => {
  if (!form.reportValidity()) return;
  const { body } = message();
  copy(body, 'Skopiowano wiadomość. Wklej ją w swojej poczcie i wyślij na ' + ADDRESS + '.');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { subject, body } = message();
  // Strona niczego nie wysyła: przekazujemy gotową wiadomość do programu
  // pocztowego odwiedzającego.
  window.location.href =
    'mailto:' + ADDRESS +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);
});
