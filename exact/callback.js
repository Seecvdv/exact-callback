// Toont de querystring uit de redirect van Exact, zodat het lokale script
// de code (en state) kan inwisselen. Geen netwerkverkeer, geen opslag.
(function () {
  var msg = document.getElementById('msg');
  var out = document.getElementById('out');
  var copy = document.getElementById('copy');
  var raw = window.location.search.replace(/^\?/, '');

  // Code meteen uit de adresbalk en de geschiedenis van dit tabblad halen.
  if (raw) {
    try { window.history.replaceState(null, '', window.location.pathname); } catch (e) {}
  }

  var params = new URLSearchParams(raw);
  if (params.get('error')) {
    msg.textContent = 'Exact gaf een fout: ' + params.get('error') +
      (params.get('error_description') ? ' (' + params.get('error_description') + ')' : '');
    return;
  }
  if (!params.get('code')) {
    msg.textContent = 'Geen code gevonden. Start het inloggen opnieuw vanuit het script.';
    return;
  }

  msg.textContent = 'Gelukt. Kopieer de regel hieronder en plak die in het script.';
  out.value = raw;            // nog URL-gecodeerd; het script decodeert
  out.hidden = false;
  copy.hidden = false;
  copy.addEventListener('click', function () {
    out.select();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(out.value).then(function () { copy.textContent = 'Gekopieerd'; });
    } else {
      document.execCommand('copy');
      copy.textContent = 'Gekopieerd';
    }
  });
})();
