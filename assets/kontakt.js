// Przycisk „Kopiuj adres”. Działa tylko z JavaScriptem, więc dopiero on go
// pokazuje.
const ADDRESS = 'miejsce.spoczynku@proton.me';

const button = document.getElementById('copy-address');
const copyStatus = document.getElementById('copy-status');

button.hidden = false;
button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(ADDRESS);
    copyStatus.textContent = 'Skopiowano adres.';
  } catch {
    copyStatus.textContent =
      'Nie udało się skopiować. Zaznacz adres i skopiuj go ręcznie.';
  }
});
