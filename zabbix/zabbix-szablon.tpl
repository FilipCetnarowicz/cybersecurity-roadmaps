<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Zabbix 8.0 · Roadmapa ZCS · AdminPath</title>
  <meta name="description" content="Interaktywna ścieżka do Zabbix Certified Specialist. Odhaczaj tematy, wykonuj ćwiczenia i sprawdź wiedzę o monitorowaniu firmy.">
  <link rel="icon" href="data:image/svg+xml;base64,@LOGO@">
  <style>@FONTS@
  @CSS@</style>
  <script>try { if (localStorage.getItem('adminpath-theme')==='dark') document.documentElement.classList.add('dark'); }catch {}</script>
</head>
<body>
  <a class="skip" href="#mapa">Przejdź do tematów</a>
  <svg class="sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">@SPRITE@</svg>
  <header>
    <div class="wrap top">
      <a class="brand" data-home href="../index.html"><img src="data:image/svg+xml;base64,@MARK@" width="34" height="34" alt="">AdminPath</a>
      <span class="divider"></span>
      <a class="back" aria-label="Wróć do mapy" data-home href="../index.html#karta/zabbix">@I:arrow-left@ <span>Wróć do mapy</span></a>
      <div class="actions">
        <button id="manage" aria-label="Zapis postępu" class="control">@I:save@ <span>Zapis postępu</span>@I:chevron-down@</button>
        <button id="theme" class="square" aria-label="Włącz tryb ciemny">@I:moon@</button>
      </div>
    </div>
  </header>
  <main class="wrap">
    <div class="intro">
      <div class="identity">
        <img class="logo" src="data:image/svg+xml;base64,@LOGO@" alt="" width="68" height="68">
        <div><h1>Zabbix <span>8.0 LTS</span></h1>
          <a class="cert" href="https://www.zabbix.com/training_specialist" target="_blank" rel="noopener">Zabbix Certified Specialist (ZCS) @I:arrow-up-right@</a>
        </div>
      </div>
      <section class="summary" aria-label="Postęp nauki">
        <div class="summary-row"><b>Twój postęp</b><span id="amount"></span><strong id="percent"></strong></div>
        <progress value="0" max="48" aria-label="Ukończone tematy"></progress>
        <div class="statusline"><span id="finished"></span><span id="local"></span></div>
      </section>
    </div>
    <div class="toolbar">
      <div class="seg" role="group" aria-label="Sposób wyświetlania">
        <button data-view="map" aria-pressed="true">@I:network@ Mapa</button>
        <button data-view="list" aria-pressed="false">@I:list@ Lista</button>
      </div>
      <label class="search">@I:search@<input type="search" id="search" autocomplete="off" placeholder="Szukaj tematu…" aria-label="Szukaj tematu"><kbd>/</kbd></label>
      <label class="select">@I:sliders-horizontal@<select id="filter" aria-label="Filtr tematów">
        <option value="all">Wszystkie</option><option value="left">Pozostałe</option><option value="todo">Do zrobienia</option><option value="doing">W trakcie</option><option value="done">Ukończone</option><option value="lab">Laboratoria</option><option value="notes">Z notatką</option>
      </select>@I:chevron-down@</label>
      <button class="primary" id="resume"></button>
    </div>
    <section class="board" aria-label="Ścieżka do ZCS">
      <div class="intro-map">
        <span><i class="swatch yellow"></i>Etap</span>
        <span><i class="swatch plain"></i>Temat</span>
        <span><i class="swatch purple"></i>Laboratorium</span>
        <span class="doing-key" hidden><i class="swatch blue"></i>W trakcie</span>
        <span><i class="swatch mint">@I:check@</i>Ukończone</span>
        <button id="help" aria-label="Jak korzystać?">@I:circle-help@ <span>Jak korzystać?</span></button>
      </div>
      <div id="results" role="status"></div>
      <div id="mapa" tabindex="-1">
        <svg id="wires" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"></svg>
        <div id="path"></div>
      </div>
    </section>
  </main>
  <footer class="wrap">
    <span>AdminPath · Niezależna ścieżka nauki</span>
    <div><a href="https://www.zabbix.com/training_specialist#program" target="_blank" rel="noopener">Program ZCS @I:arrow-up-right@</a>
    <a href="https://www.zabbix.com/documentation/8.0/en/manual" target="_blank" rel="noopener">Dokumentacja @I:arrow-up-right@</a></div>
  </footer>
  <dialog id="dialog" aria-labelledby="modal-heading"></dialog>
  <input type="file" id="upload" accept=".json,application/json" hidden>
  <div id="toast" role="status" aria-atomic="true"></div>
  <button class="square" id="up" aria-label="Wróć na górę" hidden>@I:arrow-up@</button>
  <noscript>Włącz JavaScript, aby otworzyć mapę i zapisywać postęp.</noscript>
  <script>
    'use strict';
    const initial=@STATE@;
    @DATA@
    @APP@
  </script>
  <!-- @LICENSES@ -->
</body>
</html>
