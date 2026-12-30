// Jedna próbka na repozytorium. Zachowujemy także daty częściowych aktualizacji.
function githubStars(read, save) {
  const sources = [...new Set(tools.map((t) => t.github).filter(Boolean))];
  const key = 'stars-v1-' + starSnapshot;
  const validCount = (n) => Number.isSafeInteger(n) && n >= 0;
  const cache = {};
  const data = read(key, {});
  for (const repo of sources) {
    const row = data[repo];
    if (validCount(row?.count) && row.time > 0 && row.time <= Date.now() && Number.isSafeInteger(row.time))
      cache[repo] = { count: row.count, time: row.time };
  }
  const time = (repo) => cache[repo]?.time || 0;
  const date = (repo) =>
    time(repo)
      ? new Date(time(repo)).toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' })
      : starSnapshot;
  const count = (t) => cache[t.github]?.count ?? t.stars;
  const size = sources.length;
  let busy = false,
    message = '',
    progress = 0;
  function status() {
    if (busy) return 'Pobieranie z GitHuba · ' + progress + ' / ' + size;
    if (message) return message;
    if (!sources.length) return 'Brak repozytoriów';
    const newest = sources.reduce((a, b) => (time(a) > time(b) ? a : b));
    const current = sources.filter((r) => time(r) === time(newest)).length;
    return current === size
      ? 'Gwiazdki z ' + date(newest)
      : 'Ostatnia aktualizacja · ' + current + ' / ' + size + ' · ' + date(newest);
  }

  async function refresh(onProgress) {
    if (busy) return;
    busy = true;
    progress = 0;
    message = '';
    onProgress();
    const started = Date.now();
    let updated = 0,
      failures = 0,
      local = true,
      reason = '';
    // Najstarsze wpisy w pierwszej kolejności, żeby po wyczerpaniu limitu można było uzupełnić braki.
    const queue = [...sources].sort((a, b) => time(a) - time(b));
    for (const repo of queue) {
      if (!navigator.onLine) {
        reason = 'Brak połączenia z internetem.';
        break;
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      try {
        const response = await fetch('https://api.github.com/repos/' + repo, {
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          cache: 'no-store',
          signal: controller.signal,
        });
        const limited =
          response.status === 429 ||
          response.status === 403 ||
          response.headers.get('x-ratelimit-remaining') === '0';
        if (response.ok) {
          const value = (await response.json()).stargazers_count;
          if (validCount(value)) {
            cache[repo] = { count: value, time: started };
            updated++;
            local = save(key, cache);
          }
        }
        failures = 0;
        if (limited && updated < size) {
          const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
          const retry =
            reset > Date.now() && reset < Date.now() + 86400000
              ? ' po ' + new Date(reset).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
              : ' później';
          reason = 'GitHub ograniczył dostęp. Spróbuj ponownie' + retry + '.';
          break;
        }
      } catch {
        if (++failures >= 3) {
          reason = 'Nie udało się połączyć z GitHubem.';
          break;
        }
      } finally {
        clearTimeout(timer);
        progress++;
        onProgress();
      }
    }
    busy = false;
    message = 'Odświeżono ' + updated + ' z ' + size + ' repozytoriów.';
    if (updated === size) message = 'Odświeżono ' + size + ' repozytoriów · ' + date(sources[0]);
    else message += ' ' + reason + ' Pozostałe wartości zachowano.';
    if (!local) message += ' Zmiany tylko w tej karcie.';
  }
  return {
    count,
    date,
    status,
    refresh,
    size,
    get busy() {
      return busy;
    },
  };
}
