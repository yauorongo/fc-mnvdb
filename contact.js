/* Écrire au club — formulaire interne (texte + photos + vidéos), à la place des liens « mailto: » qui ouvrent Outlook.
   Les messages sont rangés dans la boîte de réception de l'Espace Club (IndexedDB de ce navigateur — démo sans serveur).
   Inclure ce fichier sur chaque page : <script src="contact.js"></script>. Tous les liens mailto:fc.mnvdb@free.fr
   ouvrent alors le formulaire, avec le sujet pré-rempli. Autre page : clubContact.open({ subject: '…' }). */
(function () {
  const CLUB = 'FC MNVDB', MAX_TOTAL = 80 * 1024 * 1024, MAX_FILES = 8;

  /* ---------- Boîte de réception (IndexedDB) ---------- */
  const DB = 'mnvdb-inbox', STORE = 'messages';
  const open = () => new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => { const s = r.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true }); s.createIndex('date', 'date'); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  const tx = (mode, fn) => open().then(db => new Promise((res, rej) => {
    const t = db.transaction(STORE, mode), q = fn(t.objectStore(STORE));
    t.oncomplete = () => { res(q && q.result); db.close(); }; t.onerror = () => rej(t.error);
  }));
  const inbox = {
    add: m => tx('readwrite', s => s.add(m)),
    list: () => tx('readonly', s => s.getAll()).then(l => (l || []).sort((a, b) => b.date - a.date)),
    update: m => tx('readwrite', s => s.put(m)),
    remove: id => tx('readwrite', s => s.delete(id)),
    count: () => tx('readonly', s => s.count()),
  };
  window.clubInbox = inbox;

  /* ---------- Formulaire ---------- */
  const CSS = `
  .cc-back{ position:fixed; inset:0; z-index:90; display:none; align-items:center; justify-content:center; padding:1rem; background:rgba(21,21,26,.62); backdrop-filter:blur(4px); }
  .cc-back.on{ display:flex; }
  .cc-box{ width:100%; max-width:40rem; max-height:calc(100vh - 2rem); overflow:auto; background:#fff; color:#15151A; border-radius:1.25rem; padding:1.5rem;
    box-shadow:0 40px 90px -40px rgba(230,57,70,.5), 0 20px 40px -24px rgba(21,21,26,.5); font-family:'Manrope',system-ui,sans-serif; animation:ccIn .35s cubic-bezier(.16,1,.3,1) both; }
  @media (min-width:640px){ .cc-box{ padding:2rem; } }
  @keyframes ccIn{ from{ opacity:0; transform:translateY(16px) scale(.98); } to{ opacity:1; transform:none; } }
  .cc-eyebrow{ font-family:'Archivo',sans-serif; font-weight:700; letter-spacing:.22em; text-transform:uppercase; font-size:.66rem; color:#E63946; }
  .cc-title{ font-family:'Anton',sans-serif; text-transform:uppercase; font-size:1.9rem; line-height:1; margin:.4rem 0 .5rem; }
  .cc-sub{ font-size:.85rem; color:#6E6C72; margin:0 0 1.25rem; line-height:1.55; }
  .cc-lbl{ display:block; font-family:'Archivo',sans-serif; font-weight:700; letter-spacing:.14em; text-transform:uppercase; font-size:.62rem; color:#6E6C72; margin-bottom:.35rem; }
  .cc-field{ width:100%; background:#fff; border:1px solid #E7E3DC; color:#15151A; border-radius:.6rem; padding:.7rem .9rem; font:inherit; font-size:.92rem; }
  .cc-field:focus{ outline:none; border-color:#E63946; box-shadow:0 0 0 3px rgba(230,57,70,.18); }
  .cc-grid{ display:grid; gap:.9rem; margin-bottom:.9rem; } @media (min-width:640px){ .cc-grid{ grid-template-columns:1fr 1fr; } }
  .cc-drop{ border:2px dashed #E7E3DC; border-radius:.9rem; padding:1rem; text-align:center; cursor:pointer; transition:border-color .2s, background-color .2s; font-size:.85rem; color:#6E6C72; }
  .cc-drop:hover, .cc-drop.over{ border-color:#E63946; background:#FFF5F5; }
  .cc-drop:focus-visible{ outline:none; box-shadow:0 0 0 3px rgba(230,57,70,.4); }
  .cc-drop b{ color:#15151A; }
  .cc-files{ display:grid; grid-template-columns:repeat(auto-fill, minmax(84px,1fr)); gap:.6rem; margin-top:.8rem; }
  .cc-file{ position:relative; aspect-ratio:1; border-radius:.7rem; overflow:hidden; background:#F6F3EE; border:1px solid #E7E3DC; }
  .cc-file img, .cc-file video{ width:100%; height:100%; object-fit:cover; display:block; }
  .cc-file span{ position:absolute; left:0; right:0; bottom:0; padding:.25rem .4rem; font-size:.6rem; color:#fff; background:linear-gradient(to top, rgba(0,0,0,.75), transparent); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .cc-file button{ position:absolute; top:.25rem; right:.25rem; width:1.4rem; height:1.4rem; border-radius:50%; background:#15151A; color:#fff; border:0; cursor:pointer; font-size:.75rem; line-height:1; }
  .cc-file button:hover{ background:#E63946; } .cc-file button:focus-visible{ outline:none; box-shadow:0 0 0 2px #fff, 0 0 0 4px #E63946; }
  .cc-badge{ position:absolute; top:.3rem; left:.3rem; font-family:'Archivo',sans-serif; font-weight:700; font-size:.55rem; letter-spacing:.08em; text-transform:uppercase; background:#fff; color:#15151A; padding:.15rem .4rem; border-radius:999px; }
  .cc-row{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:.75rem; margin-top:1.25rem; }
  .cc-btn{ display:inline-flex; align-items:center; justify-content:center; gap:.5rem; font-weight:700; border-radius:999px; padding:.8rem 1.4rem; font-size:.9rem; border:0; cursor:pointer; font-family:inherit;
    transition:transform .3s cubic-bezier(.2,.8,.2,1), background-color .25s, opacity .2s; }
  .cc-btn:active{ transform:translateY(1px) scale(.985); }
  .cc-primary{ background:#E63946; color:#fff; box-shadow:0 10px 30px -8px rgba(230,57,70,.55); } .cc-primary:hover{ background:#FF4D5A; transform:translateY(-2px); }
  .cc-primary:disabled{ opacity:.6; cursor:wait; transform:none; }
  .cc-ghost{ background:transparent; color:#15151A; box-shadow:inset 0 0 0 1px rgba(21,21,26,.2); } .cc-ghost:hover{ background:#F6F3EE; transform:translateY(-2px); }
  .cc-btn:focus-visible{ outline:none; box-shadow:0 0 0 3px #fff, 0 0 0 5px rgba(230,57,70,.65); }
  .cc-x{ position:absolute; top:1rem; right:1rem; width:2.4rem; height:2.4rem; border-radius:50%; border:1px solid #E7E3DC; background:#fff; color:#15151A; cursor:pointer; display:grid; place-items:center; transition:transform .25s cubic-bezier(.2,.8,.2,1), color .2s; }
  .cc-x:hover{ transform:rotate(90deg); color:#E63946; } .cc-x:focus-visible{ outline:none; box-shadow:0 0 0 3px rgba(230,57,70,.5); }
  .cc-note{ font-size:.72rem; color:#6E6C72; line-height:1.5; }
  .cc-err{ color:#B32330; font-size:.8rem; font-weight:700; display:none; margin-top:.5rem; } .cc-err.on{ display:block; }
  .cc-done{ text-align:center; padding:1rem 0; }
  .cc-done .ok{ width:4rem; height:4rem; border-radius:50%; background:#E63946; color:#fff; display:grid; place-items:center; margin:0 auto 1rem; animation:ccPop .5s cubic-bezier(.2,1.4,.4,1) both; }
  @keyframes ccPop{ from{ transform:scale(.5); opacity:0; } to{ transform:none; opacity:1; } }
  @media (prefers-reduced-motion: reduce){ .cc-box, .cc-done .ok{ animation:none; } }`;

  const HTML = `<div class="cc-back" id="ccBack" role="dialog" aria-modal="true" aria-labelledby="ccTitle">
  <div class="cc-box" style="position:relative">
    <button type="button" class="cc-x" id="ccClose" aria-label="Fermer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
    <form id="ccForm" novalidate>
      <p class="cc-eyebrow">Écrire au club</p>
      <h2 class="cc-title" id="ccTitle">Un message, des photos, une vidéo</h2>
      <p class="cc-sub">Votre message part directement au secrétariat du ${CLUB}, sans passer par votre messagerie. Vous pouvez joindre des photos et des vidéos (jusqu'à ${MAX_FILES} fichiers, 80 Mo au total).</p>
      <div class="cc-grid">
        <label><span class="cc-lbl">Votre nom</span><input class="cc-field" id="ccName" required autocomplete="name" placeholder="Prénom Nom"></label>
        <label><span class="cc-lbl">Votre e-mail</span><input class="cc-field" id="ccMail" type="email" required autocomplete="email" placeholder="vous@exemple.fr"></label>
      </div>
      <label style="display:block;margin-bottom:.9rem"><span class="cc-lbl">Sujet</span><input class="cc-field" id="ccSubject" required placeholder="Sujet du message"></label>
      <label style="display:block;margin-bottom:.9rem"><span class="cc-lbl">Message</span><textarea class="cc-field" id="ccText" rows="5" required placeholder="Bonjour, …"></textarea></label>
      <span class="cc-lbl">Photos &amp; vidéos (facultatif)</span>
      <div class="cc-drop" id="ccDrop" tabindex="0" role="button" aria-label="Ajouter des photos ou des vidéos"><b>Glissez vos fichiers ici</b> ou cliquez pour choisir<br><span class="cc-note">JPG, PNG, HEIC, MP4, MOV…</span></div>
      <input type="file" id="ccFiles" accept="image/*,video/*" multiple hidden>
      <div class="cc-files" id="ccList"></div>
      <p class="cc-err" id="ccErr"></p>
      <div class="cc-row">
        <p class="cc-note" style="max-width:20rem">Démo : le message est rangé dans la boîte de réception de l'Espace Club de ce navigateur. En production, il est envoyé au secrétariat.</p>
        <button type="submit" class="cc-btn cc-primary" id="ccSend">Envoyer au club <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </div>
    </form>
    <div class="cc-done" id="ccDone" hidden>
      <div class="ok"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg></div>
      <p class="cc-eyebrow">Message envoyé</p>
      <h2 class="cc-title">Merci, c'est bien reçu.</h2>
      <p class="cc-sub" id="ccDoneText"></p>
      <button type="button" class="cc-btn cc-ghost" id="ccDoneClose">Fermer</button>
    </div>
  </div>
</div>`;

  let files = [], lastFocus = null;
  const $ = id => document.getElementById(id);
  const fmt = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' Mo' : Math.max(1, Math.round(n / 1024)) + ' Ko';

  function mount() {
    if ($('ccBack')) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    document.body.insertAdjacentHTML('beforeend', HTML);
    $('ccClose').onclick = close; $('ccDoneClose').onclick = close;
    $('ccBack').addEventListener('click', e => { if (e.target === $('ccBack')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('ccBack').classList.contains('on')) close(); });
    const drop = $('ccDrop'), input = $('ccFiles');
    drop.onclick = () => input.click();
    drop.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } };
    ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
    drop.addEventListener('drop', e => addFiles(e.dataTransfer.files));
    input.onchange = () => { addFiles(input.files); input.value = ''; };
    $('ccForm').onsubmit = submit;
  }
  function addFiles(list) {
    const err = $('ccErr'); err.classList.remove('on');
    for (const f of list) {
      if (!/^(image|video)\//.test(f.type)) { err.textContent = `« ${f.name} » n'est ni une photo ni une vidéo.`; err.classList.add('on'); continue; }
      if (files.length >= MAX_FILES) { err.textContent = `${MAX_FILES} fichiers maximum.`; err.classList.add('on'); break; }
      if (files.reduce((s, x) => s + x.size, 0) + f.size > MAX_TOTAL) { err.textContent = 'Taille totale limitée à 80 Mo.'; err.classList.add('on'); break; }
      files.push(f);
    }
    renderFiles();
  }
  function renderFiles() {
    const box = $('ccList'); box.innerHTML = '';
    files.forEach((f, i) => {
      const url = URL.createObjectURL(f), video = f.type.startsWith('video/');
      const el = document.createElement('div'); el.className = 'cc-file';
      el.innerHTML = (video ? `<video src="${url}" muted preload="metadata"></video>` : `<img src="${url}" alt="">`) +
        `<i class="cc-badge">${video ? 'Vidéo' : 'Photo'}</i><span>${f.name} · ${fmt(f.size)}</span><button type="button" aria-label="Retirer ${f.name}">✕</button>`;
      el.querySelector('button').onclick = () => { files.splice(i, 1); URL.revokeObjectURL(url); renderFiles(); };
      box.appendChild(el);
    });
  }
  async function submit(e) {
    e.preventDefault();
    const form = $('ccForm'); if (!form.reportValidity()) return;
    const btn = $('ccSend'); btn.disabled = true; btn.textContent = 'Envoi…';
    const msg = { date: Date.now(), name: $('ccName').value.trim(), email: $('ccMail').value.trim(), subject: $('ccSubject').value.trim(), text: $('ccText').value.trim(),
      page: location.pathname.split('/').pop() || 'index.html', read: false,
      files: files.map(f => ({ name: f.name, type: f.type, size: f.size, blob: f })) };
    try {
      const id = await inbox.add(msg);
      try { localStorage.setItem('mnvdb_contact', JSON.stringify({ name: msg.name, email: msg.email })); } catch (_) {}
      form.hidden = true; $('ccDone').hidden = false;
      $('ccDoneText').textContent = `Référence n° ${String(id).padStart(4, '0')} · ${files.length ? files.length + ' fichier(s) joint(s) · ' : ''}le club vous répond à ${msg.email} sous 48 h.`;
      files = []; renderFiles();
    } catch (err) {
      $('ccErr').textContent = 'Impossible d\'enregistrer le message dans ce navigateur (' + (err && err.message || err) + ').'; $('ccErr').classList.add('on');
    }
    btn.disabled = false; btn.innerHTML = 'Envoyer au club <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  }
  function openModal(opts = {}) {
    mount();
    lastFocus = document.activeElement;
    $('ccForm').hidden = false; $('ccDone').hidden = true; $('ccErr').classList.remove('on');
    if (opts.subject !== undefined) $('ccSubject').value = opts.subject;
    try { const saved = JSON.parse(localStorage.getItem('mnvdb_contact') || 'null'); if (saved) { if (!$('ccName').value) $('ccName').value = saved.name; if (!$('ccMail').value) $('ccMail').value = saved.email; } } catch (_) {}
    $('ccBack').classList.add('on'); document.body.style.overflow = 'hidden';
    setTimeout(() => ($('ccName').value ? $('ccSubject') : $('ccName')).focus(), 50);
  }
  function close() {
    $('ccBack').classList.remove('on'); document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.clubContact = { open: openModal, close };

  /* Les liens « mailto: » vers le club ouvrent le formulaire (sujet repris du lien). */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="mailto:"]'); if (!a) return;
    e.preventDefault();
    const q = a.getAttribute('href').split('?')[1] || '';
    const subject = new URLSearchParams(q).get('subject') || '';
    openModal({ subject: subject.replace(/\+/g, ' ') });
  });
})();
