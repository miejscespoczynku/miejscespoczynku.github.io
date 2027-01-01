// Ikona kopiowania obok adresu. Działa tylko z JavaScriptem, więc dopiero on
// ją pokazuje.
const ADDRESS = 'miejsce.spoczynku@proton.me';

const button = document.getElementById('copy-address');
const copyStatus = document.getElementById('copy-status');

button.hidden = false;
button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(ADDRESS);
    copyStatus.textContent = 'Skopiowano';
  } catch {
    copyStatus.textContent = 'Nie udało się skopiować';
  }
});
