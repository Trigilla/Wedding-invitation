// Dark mode and back-to-top, shared by all pages
(() => {
  const style = document.createElement('style');
  style.textContent = `.tools { position: fixed; left: 10px; bottom: 10px; z-index: 8; display: flex; gap: 6px; }
    .tools button { width: 42px; height: 42px; padding: 0; margin: 0; border: 0; border-radius: 50%; background: #b08a3e; color: white; font-size: 1.2rem; cursor: pointer; }
    html body.dark { background: #241c1c; color: #f0e6da; }
    body.dark nav, body.dark .post, body.dark article, body.dark dialog, body.dark main div div[style] { background: #342a2a !important; color: #f0e6da; }`;
  document.head.append(style);
  const bar = document.createElement('div');
  bar.className = 'tools';
  bar.innerHTML = '<button aria-label="Dark mode">☾</button><button aria-label="Back to top">↑</button>';
  const [dark, up] = bar.children;
  try { document.body.classList.toggle('dark', localStorage.getItem('dark') === '1'); } catch (e) {}
  dark.onclick = () => {
    const on = document.body.classList.toggle('dark');
    try { localStorage.setItem('dark', on ? '1' : '0'); } catch (e) {}
  };
  up.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  document.body.append(bar);
})();

// Finishing touches for every page
(() => {
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap';
  const icon = document.createElement('link');
  icon.rel = 'icon';
  icon.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='80' font-size='80'>💍</text></svg>";
  const style = document.createElement('style');
  style.textContent = `
    html { scroll-behavior: smooth; }
    nav { position: sticky; top: 0; z-index: 7; box-shadow: 0 4px 14px #7a5c2e22; }
    nav a.here { outline: 2px solid #7a5c2e; outline-offset: 2px; }
    h1 { font-family: "Great Vibes", cursive; font-weight: 400; color: #b08a3e; font-size: clamp(2.4rem, 8vw, 4rem); }
    #gallery .post, main article { transition: transform .3s, box-shadow .3s; }
    #gallery .post:hover, #letters article:hover { transform: translateY(-4px); box-shadow: 0 12px 26px #7a5c2e40; }
    .tile img { transition: filter .3s; }
    .tile:hover img { filter: brightness(1.1) saturate(1.15); }
    :focus-visible { outline: 3px solid #c9a24b; outline-offset: 2px; }
    h1, main, #gallery, body > div[style], body > p, body > hr { animation: rise .8s ease both; }
    dialog[open] { animation: rise .35s ease; }
    @keyframes rise { from { opacity: 0; translate: 0 18px; } }
    footer { padding: 30px 16px 70px; text-align: center; color: #b08a3e; font: italic 15px Georgia, serif; border-top: 3px double #c9a24b; margin-top: 30px; }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }`;
  document.head.append(font, icon, style);
  const page = location.pathname.split('/').pop() || 'aydalla.html';
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('here', a.getAttribute('href') === page));
  const footer = document.createElement('footer');
  footer.textContent = '♥ Mr and Ms Aydalla · Thank you for celebrating with us ♥';
  document.body.append(footer);
})();

// Extra features
(() => {
  const read = key => { try { return localStorage.getItem(key) || ''; } catch (e) { return ''; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch (e) {} };

  const party = document.createElement('button');
  party.textContent = '🎉';
  party.setAttribute('aria-label', 'Celebrate');
  party.onclick = () => {
    for (let i = 0; i < 30; i++) {
      const bit = document.createElement('span');
      bit.textContent = ['♥', '✿', '✦'][i % 3];
      bit.style.cssText = `position:fixed;top:-30px;left:${Math.random() * 95}vw;color:${['#e0527a', '#c9a24b', '#8e6bd1'][i % 3]};font-size:24px;pointer-events:none;z-index:20`;
      document.body.append(bit);
      bit.animate([{ translate: '0 0' }, { translate: '0 110vh', rotate: '360deg' }], { duration: 1500 + Math.random() * 1500 })
        .onfinish = () => bit.remove();
    }
  };
  document.querySelector('.tools').append(party);

  const box = document.getElementById('caption');
  if (box) {
    box.value = read('draft');
    box.dispatchEvent(new Event('input'));
    box.addEventListener('input', () => write('draft', box.value));
    const total = document.createElement('p');
    document.querySelector('h1').after(total);
    withStore('readonly', store => {
      store.getAll().onsuccess = e => {
        const all = e.target.result;
        const pictures = all.reduce((sum, v) => sum + (v.files ? v.files.length : 1), 0);
        total.textContent = all.length + ' posts · ' + pictures + ' pictures shared';
      };
    });
  }

  document.querySelectorAll('input[type="password"]').forEach(field => {
    const eye = document.createElement('button');
    eye.textContent = '👁';
    eye.setAttribute('aria-label', 'Show password');
    eye.onclick = () => field.type = field.type === 'password' ? 'text' : 'password';
    field.after(eye);
  });

  const list = document.getElementById('letters');
  if (list) {
    const print = document.createElement('button');
    print.textContent = 'Print messages';
    print.onclick = () => window.print();
    list.before(print);
  }
})();

// More features
(() => {
  const make = (tag, text, action) => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (action) el.onclick = action;
    return el;
  };
  const style = make('style', `.extra { background:#b08a3e; color:white; border:0; border-radius:30px; padding:9px 18px; margin:5px; cursor:pointer; transition:.3s; }
    .extra:hover { transform:translateY(-3px); box-shadow:0 8px 14px #0003; }
    #progress { position:fixed; top:0; left:0; height:4px; background:#e0527a; z-index:30; }
    @media print { .tools, #progress, nav, footer, button, input { display:none !important; } }`);
  document.head.append(style);

  const progress = make('div', '');
  progress.id = 'progress';
  document.body.append(progress);
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  });

  // Falling petals on or off
  let petals;
  document.querySelector('.tools').append(make('button', '🌸', () => {
    if (petals) { clearInterval(petals); petals = 0; return; }
    petals = setInterval(() => {
      const p = make('span', '🌸');
      p.style.cssText = `position:fixed;top:-30px;left:${Math.random() * 95}vw;pointer-events:none;z-index:20`;
      document.body.append(p);
      p.animate([{ translate: '0 0' }, { translate: '60px 110vh', rotate: '300deg' }], { duration: 5000 }).onfinish = () => p.remove();
    }, 350);
  }));

  // Gallery: jump to a random memory
  const gallery = document.querySelector('div#gallery');
  if (gallery) {
    gallery.before(make('button', '🎲 Random memory', () => {
      const posts = [...gallery.querySelectorAll('.post:not([hidden])')];
      const post = posts[Math.floor(Math.random() * posts.length)];
      if (!post) return;
      post.scrollIntoView({ block: 'center' });
      post.animate([{ scale: 1 }, { scale: 1.04 }, { scale: 1 }], { duration: 800 });
    }));
    gallery.previousElementSibling.className = 'extra';
  }

  // Admin: select many posts, reorder, back up
  const posts = document.getElementById('posts');
  if (posts) {
    const boxes = () => [...posts.querySelectorAll('article:not([hidden]) .pick')];
    const bar = make('p', '');
    bar.append(
      make('button', 'Select all', () => { const all = boxes().every(b => b.checked); boxes().forEach(b => b.checked = !all); }),
      make('button', 'Delete selected', () => {
        const keys = boxes().filter(b => b.checked).map(b => Number(b.closest('article').dataset.key));
        if (!keys.length || !confirm(`Delete ${keys.length} post(s)?`)) return;
        withStore('readwrite', store => {
          keys.forEach(k => store.delete(k));
          store.transaction.oncomplete = () => {
            keys.forEach(k => { try { localStorage.removeItem('post' + k); } catch (e) {} });
            showPosts();
          };
        });
      }),
      make('button', 'Oldest / newest', () => posts.append(...[...posts.children].reverse())),
      make('button', 'Download report', () => {
        const link = document.createElement('a');
        const text = [...posts.querySelectorAll('article')].map(a =>
          [a.querySelector('strong'), ...a.querySelectorAll('.row')].map(el => el.firstChild.textContent).join('\n')).join('\n\n');
        link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
        link.download = 'posts-report.txt';
        link.click();
      }));
    [...bar.children].forEach(b => b.className = 'extra');
    posts.before(bar);
    new MutationObserver(() => posts.querySelectorAll('article').forEach(card => {
      if (card.querySelector('.pick')) return;
      const label = make('label', ' Select');
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.className = 'pick';
      label.prepend(check);
      card.prepend(label);
    })).observe(posts, { childList: true });
  }

  // Couple's inbox: read messages aloud
  const letters = document.getElementById('letters');
  if (letters && window.speechSynthesis) {
    new MutationObserver(() => letters.querySelectorAll('article').forEach(card => {
      if (card.querySelector('.say')) return;
      const text = card.firstChild.textContent;
      const say = make('button', '🔊 Read aloud', () => {
        speechSynthesis.cancel();
        speechSynthesis.speak(new SpeechSynthesisUtterance(text));
      });
      say.className = 'extra say';
      card.append(say);
    })).observe(letters, { childList: true });
  }
})();

// Admin tools, pins, announcement and text size
(() => {
  const get = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch (e) { return fallback; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { alert('Could not save. Storage may be full.'); } };
  const button = (text, action) => {
    const b = document.createElement('button');
    b.className = 'extra';
    b.textContent = text;
    b.onclick = action;
    return b;
  };

  // All pages: bigger text
  let zoom = get('zoom', 1);
  document.body.style.zoom = zoom;
  document.querySelector('.tools').append(Object.assign(document.createElement('button'), {
    textContent: 'A+',
    onclick: () => { zoom = zoom >= 1.3 ? 1 : zoom + 0.15; document.body.style.zoom = zoom; set('zoom', zoom); }
  }));

  // Home: announcement written by the admin
  const notice = get('notice', '');
  if (document.getElementById('caption') && notice) {
    const banner = document.createElement('p');
    banner.textContent = '📣 ' + notice;
    banner.style.cssText = 'margin:0;padding:12px;background:#f7dbe0;color:#5c1d34;font-weight:bold';
    document.querySelector('nav').after(banner);
  }

  // Gallery: pinned posts first
  const gallery = document.querySelector('div#gallery');
  if (gallery) {
    const watcher = new MutationObserver(() => {
      watcher.disconnect();
      const pins = get('pins', []);
      [...gallery.querySelectorAll('.post')].reverse().forEach(post => {
        if (!pins.includes(Number(post.dataset.key))) return;
        post.querySelector('header').append(' 📌');
        gallery.prepend(post);
      });
    });
    watcher.observe(gallery, { childList: true });
  }

  const posts = document.getElementById('posts');
  if (!posts) return;

  function edit(key) {
    withStore('readonly', store => {
      store.get(key).onsuccess = e => {
        let value = e.target.result;
        if (!(value.files || value.file)) value = { files: [value], name: 'Mr and Ms Aydalla' };
        const name = prompt('Name on the post', value.name || '');
        if (name === null) return;
        const caption = prompt('Caption', value.caption || '');
        if (caption === null) return;
        withStore('readwrite', s => {
          s.put({ ...value, name: name.trim() || 'Guest', caption: caption.trim() }, key);
          s.transaction.oncomplete = showPosts;
        });
      };
    });
  }

  new MutationObserver(() => posts.querySelectorAll('article').forEach(card => {
    if (card.querySelector('.tools2')) return;
    const key = Number(card.dataset.key);
    const row = document.createElement('div');
    row.className = 'tools2 row';
    const pin = button(get('pins', []).includes(key) ? '📌 Unpin' : '📌 Pin to top', () => {
      const pins = get('pins', []);
      const on = !pins.includes(key);
      set('pins', on ? [...pins, key] : pins.filter(k => k !== key));
      pin.textContent = on ? '📌 Unpin' : '📌 Pin to top';
    });
    row.append(pin, button('✏️ Edit name and caption', () => edit(key)));
    card.append(row);
  })).observe(posts, { childList: true });

  const toData = blob => new Promise(done => {
    const reader = new FileReader();
    reader.onload = () => done(reader.result);
    reader.readAsDataURL(blob);
  });

  function backup() {
    withStore('readonly', store => {
      const found = [];
      store.openCursor().onsuccess = async e => {
        const c = e.target.result;
        if (c) { found.push([c.key, c.value]); c.continue(); return; }
        const out = [];
        for (const [key, v] of found) {
          const photos = await Promise.all((v.files || [v.file || v]).map(toData));
          const named = v.files || v.file;
          out.push({ name: named ? v.name : 'Mr and Ms Aydalla', caption: v.caption, date: v.date, photos, extra: get('post' + key, null) });
        }
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
        link.download = 'aydalla-backup.json';
        link.click();
      };
    });
  }

  const picker = Object.assign(document.createElement('input'), { type: 'file', accept: '.json', hidden: true });
  picker.onchange = async () => {
    try {
      const data = JSON.parse(await picker.files[0].text());
      const records = await Promise.all(data.map(async p => ({
        extra: p.extra,
        value: { name: p.name, caption: p.caption, date: p.date, files: await Promise.all(p.photos.map(async u => (await fetch(u)).blob())) }
      })));
      withStore('readwrite', store => {
        records.forEach(r => {
          store.add(r.value).onsuccess = e => { if (r.extra) set('post' + e.target.result, r.extra); };
        });
        store.transaction.oncomplete = showPosts;
      });
    } catch (e) { alert('That backup file could not be read.'); }
    picker.value = '';
  };

  const bar = document.createElement('p');
  bar.append(
    button('💾 Back up posts', backup),
    button('📂 Restore backup', () => picker.click()),
    button('📣 Home announcement', () => {
      const text = prompt('Announcement for the Home page (leave empty to remove)', get('notice', ''));
      if (text !== null) set('notice', text.trim());
    }),
    picker);
  posts.before(bar);
})();

// Wishes wall and photo grid view
(() => {
  const get = () => { try { return JSON.parse(localStorage.getItem('wishes')) || []; } catch (e) { return []; } };
  const set = v => { try { localStorage.setItem('wishes', JSON.stringify(v)); } catch (e) {} };
  const make = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text, className: cls || '' });

  const home = document.getElementById('caption');
  const posts = document.getElementById('posts');
  if (home || posts) {
    const wall = make('section', '');
    wall.style.cssText = 'max-width:520px;margin:30px auto;padding:0 16px;text-align:center';
    const list = make('div', '');
    const draw = () => {
      const all = get();
      list.textContent = all.length ? '' : 'No wishes yet.';
      all.map((w, i) => [w, i]).reverse().forEach(([w, i]) => {
        const line = make('p', `“${w.text}” — ${w.name}`);
        line.style.cssText = 'border-bottom:1px solid #c9a24b;padding:8px;overflow-wrap:anywhere';
        if (posts) {
          const del = make('button', 'Delete', 'extra');
          del.onclick = () => { if (confirm('Delete this wish?')) { all.splice(i, 1); set(all); draw(); } };
          line.style.cssText += ';display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left';
          del.style.flex = 'none';
          line.append(del);
        }
        list.append(line);
      });
    };
    wall.append(make('h2', 'Wishes wall'));
    if (home) {
      const input = make('input', '');
      input.placeholder = 'Write a short wish';
      input.maxLength = 140;
      input.style.cssText = 'position:static;opacity:1;width:min(300px,70%);padding:10px 16px;border-radius:30px;border:1px solid #c9a24b';
      const send = make('button', 'Post wish', 'extra');
      send.onclick = () => {
        const text = input.value.trim();
        if (!text) return;
        const name = (document.getElementById('who').value || '').trim() || 'Guest';
        set([...get(), { name, text }]);
        input.value = '';
        draw();
      };
      wall.append(input, send);
    }
    wall.append(list);
    draw();
    (posts || document.querySelector('footer')).before(wall);
    if (home) document.querySelector('footer').before(wall);
  }

  const gallery = document.querySelector('div#gallery');
  if (gallery) {
    const style = make('style', `#gallery.grid { display:grid !important; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:8px; }
      #gallery.grid .post { margin:0; align-self:start; }
      #gallery.grid header, #gallery.grid .body, #gallery.grid .caption { display:none; }`);
    document.head.append(style);
    const toggle = make('button', '▦ Grid view', 'extra');
    toggle.onclick = () => toggle.textContent = gallery.classList.toggle('grid') ? '☰ Feed view' : '▦ Grid view';
    gallery.before(toggle);
  }
})();

// RSVP, dashboard, filters and read markers
(() => {
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
  const button = (textContent, onclick) => make('button', { textContent, onclick, className: 'extra' });
  const who = () => { try { return (localStorage.getItem('who') || '').trim().toLowerCase() || 'guest'; } catch (e) { return 'guest'; } };
  const center = 'max-width:520px;margin:24px auto;padding:0 16px;text-align:center';

  // Home: RSVP
  if (document.getElementById('caption')) {
    const box = make('section');
    box.style.cssText = center;
    const name = make('input', { placeholder: 'Your full name' });
    name.style.cssText = 'position:static;opacity:1;width:220px;padding:10px 16px;border-radius:30px;border:1px solid #c9a24b';
    const note = make('p');
    const reply = going => () => {
      const n = name.value.trim();
      if (!n) { note.textContent = 'Please type your name first.'; return; }
      const list = get('rsvp', []).filter(r => r.name.toLowerCase() !== n.toLowerCase());
      set('rsvp', [...list, { name: n, going }]);
      note.textContent = going ? 'Thank you, see you there!' : 'Thank you for letting us know.';
    };
    box.append(make('h2', { textContent: 'RSVP' }), name, make('br'), button('I’ll be there', reply(true)), button('Sorry, I can’t', reply(false)), note);
    document.querySelector('footer').before(box);
  }

  // Gallery: filters
  const gallery = document.querySelector('div#gallery');
  if (gallery) {
    document.head.append(make('style', { textContent: '.post.filtered { display:none !important; }' }));
    const status = make('p');
    status.setAttribute('role', 'status');
    status.style.fontWeight = 'bold';
    const filter = (test, label, empty) => e => {
      const all = [...gallery.querySelectorAll('.post')];
      all.forEach(p => p.classList.toggle('filtered', !test(p)));
      const found = all.filter(p => !p.classList.contains('filtered')).length;
      status.textContent = found ? `${label}: showing ${found} of ${all.length} posts` : empty;
      bar.querySelectorAll('button').forEach(b => b.style.outline = b === e.currentTarget ? '3px solid #5c1d34' : '');
    };
    const bar = make('p');
    bar.append(
      button('All', filter(() => true, 'All', 'No posts yet.')),
      button('♥ My likes', filter(p => (get('post' + p.dataset.key, {}).by || []).includes(who()), 'My likes', 'You have not liked any post yet. Tap a ♡ first.')),
      button('My posts', filter(p => p.querySelector('header').childNodes[1].textContent.trim().toLowerCase() === who(), 'My posts', 'No posts under your name yet. Type your name on Home before uploading.')));
    gallery.before(bar, status);
  }

  // Admin: dashboard and guest list
  const posts = document.getElementById('posts');
  if (posts) {
    const panel = make('section');
    panel.style.cssText = center;
    const draw = () => {
      const data = Object.keys(localStorage).filter(k => /^post\d+$/.test(k)).map(k => get(k, {}));
      const likes = data.reduce((n, d) => n + (d.by || []).length, 0);
      const comments = data.reduce((n, d) => n + (d.comments || []).length, 0);
      const guests = get('rsvp', []);
      panel.replaceChildren(
        make('h2', { textContent: 'Dashboard' }),
        make('p', { textContent: `♥ ${likes} likes · 💬 ${comments} comments · 📝 ${get('wishes', []).length} wishes · ✅ ${guests.filter(g => g.going).length} attending` }),
        button('Refresh', draw),
        make('h2', { textContent: 'Guest list' }));
      if (!guests.length) panel.append(make('p', { textContent: 'No RSVPs yet.' }));
      guests.forEach((g, i) => {
        const line = make('p', { textContent: `${g.name}: ${g.going ? 'attending' : 'not attending'}` });
        line.style.cssText = 'display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #c9a24b;text-align:left';
        line.append(button('Delete', () => { if (confirm('Remove this guest?')) { guests.splice(i, 1); set('rsvp', guests); draw(); } }));
        panel.append(line);
      });
      panel.append(button('Download guest list', () => {
        const rows = ['Name,Attending', ...guests.map(g => `"${g.name.replace(/"/g, '""').replace(/^[=+\-@]/, "'$&")}",${g.going ? 'Yes' : 'No'}`)];
        make('a', { href: URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' })), download: 'guest-list.csv' }).click();
      }));
    };
    posts.before(panel);
    new MutationObserver(draw).observe(posts, { childList: true });
    draw();
  }

  // Couple's inbox: read markers and a random message
  const letters = document.getElementById('letters');
  if (letters) {
    letters.before(button('🎁 Open a random message', () => {
      const all = letters.querySelectorAll('article');
      const card = all[Math.floor(Math.random() * all.length)];
      if (!card) return;
      card.scrollIntoView({ block: 'center' });
      card.animate([{ scale: 1 }, { scale: 1.05 }, { scale: 1 }], { duration: 800 });
    }));
    new MutationObserver(() => letters.querySelectorAll('article').forEach(card => {
      if (card.querySelector('.mark')) return;
      const id = card.firstChild.textContent;
      const show = () => {
        const read = get('read', []).includes(id);
        mark.textContent = read ? '✔ Read' : '● New';
        card.style.borderLeft = read ? '' : '6px solid #e0527a';
      };
      const mark = button('', () => {
        const read = get('read', []);
        set('read', read.includes(id) ? read.filter(x => x !== id) : [...read, id]);
        show();
      });
      mark.classList.add('mark');
      card.append(mark);
      show();
    })).observe(letters, { childList: true });
  }
})();

// Design, animation and extra tools
(() => {
  const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.head.append(make('style', { textContent: `
    button, nav a, label.btn { position: relative; overflow: hidden; }
    .tools button, #open, .show button { overflow: hidden; }
    #envelope { overflow: visible; }
    .show button { position: absolute; }
    .ripple { position: absolute; width: 14px; height: 14px; margin: -7px; border-radius: 50%; background: #fff9; pointer-events: none; }
    h1 { background: linear-gradient(90deg, #9a7630, #e0b85a, #b23a63, #9a7630) 0 0 / 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent !important; }
    main input, main article { box-shadow: 0 4px 14px #7a5c2e22; }
    #letters article { background: linear-gradient(160deg, #fffdf9, #fdf0f3) !important; border: 2px solid #e6d3a8; }
    body.dark #letters article { background: #342a2a !important; }
    #toast { position: fixed; left: 50%; bottom: 70px; translate: -50% 0; background: #5c1d34; color: white; padding: 10px 20px; border-radius: 30px; z-index: 120; }
    #bg { position: fixed; inset: -20px; z-index: -2; filter: blur(4px); background: url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%201200%20800%27%20preserveAspectRatio%3D%27xMidYMid%20slice%27%3E%3Crect%20width%3D%271200%27%20height%3D%27800%27%20fill%3D%27%23f8e3e6%27%2F%3E%3Cpath%20d%3D%27M0%20560Q300%20430%20650%20560T1200%20520V800H0Z%27%20fill%3D%27%23c9d3b8%27%2F%3E%3Cpath%20d%3D%27M0%20680Q400%20570%20800%20690T1200%20650V800H0Z%27%20fill%3D%27%23a8b896%27%2F%3E%3Ccircle%20cx%3D%27513%27%20cy%3D%27658%27%20r%3D%2717%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27529%27%20cy%3D%27670%27%20r%3D%2717%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27523%27%20cy%3D%27689%27%20r%3D%2717%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27503%27%20cy%3D%27689%27%20r%3D%2717%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27497%27%20cy%3D%27670%27%20r%3D%2717%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27513%27%20cy%3D%27675%27%20r%3D%2710%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%271010%27%20cy%3D%27583%27%20r%3D%2716%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%271025%27%20cy%3D%27594%27%20r%3D%2716%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%271020%27%20cy%3D%27612%27%20r%3D%2716%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%271000%27%20cy%3D%27612%27%20r%3D%2716%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27995%27%20cy%3D%27594%27%20r%3D%2716%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%271010%27%20cy%3D%27599%27%20r%3D%2710%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%2770%27%20cy%3D%27702%27%20r%3D%2723%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%2792%27%20cy%3D%27718%27%20r%3D%2723%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%2784%27%20cy%3D%27743%27%20r%3D%2723%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%2756%27%20cy%3D%27743%27%20r%3D%2723%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%2748%27%20cy%3D%27718%27%20r%3D%2723%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%2770%27%20cy%3D%27725%27%20r%3D%2714%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27484%27%20cy%3D%27682%27%20r%3D%2722%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27505%27%20cy%3D%27697%27%20r%3D%2722%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27497%27%20cy%3D%27722%27%20r%3D%2722%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27471%27%20cy%3D%27722%27%20r%3D%2722%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27463%27%20cy%3D%27697%27%20r%3D%2722%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27484%27%20cy%3D%27704%27%20r%3D%2713%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27247%27%20cy%3D%27634%27%20r%3D%2720%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27266%27%20cy%3D%27648%27%20r%3D%2720%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27259%27%20cy%3D%27670%27%20r%3D%2720%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27235%27%20cy%3D%27670%27%20r%3D%2720%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27228%27%20cy%3D%27648%27%20r%3D%2720%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27247%27%20cy%3D%27654%27%20r%3D%2712%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27563%27%20cy%3D%27639%27%20r%3D%2720%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27582%27%20cy%3D%27653%27%20r%3D%2720%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27575%27%20cy%3D%27675%27%20r%3D%2720%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27551%27%20cy%3D%27675%27%20r%3D%2720%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27544%27%20cy%3D%27653%27%20r%3D%2720%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27563%27%20cy%3D%27659%27%20r%3D%2712%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27664%27%20cy%3D%27643%27%20r%3D%2725%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27688%27%20cy%3D%27660%27%20r%3D%2725%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27679%27%20cy%3D%27688%27%20r%3D%2725%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27649%27%20cy%3D%27688%27%20r%3D%2725%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27640%27%20cy%3D%27660%27%20r%3D%2725%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27664%27%20cy%3D%27668%27%20r%3D%2715%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27721%27%20cy%3D%27688%27%20r%3D%2730%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27750%27%20cy%3D%27709%27%20r%3D%2730%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27739%27%20cy%3D%27742%27%20r%3D%2730%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27703%27%20cy%3D%27742%27%20r%3D%2730%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27692%27%20cy%3D%27709%27%20r%3D%2730%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27721%27%20cy%3D%27718%27%20r%3D%2718%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27394%27%20cy%3D%27617%27%20r%3D%2729%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27422%27%20cy%3D%27637%27%20r%3D%2729%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27411%27%20cy%3D%27669%27%20r%3D%2729%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27377%27%20cy%3D%27669%27%20r%3D%2729%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27366%27%20cy%3D%27637%27%20r%3D%2729%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27394%27%20cy%3D%27646%27%20r%3D%2717%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27212%27%20cy%3D%27659%27%20r%3D%2714%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27225%27%20cy%3D%27669%27%20r%3D%2714%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27220%27%20cy%3D%27684%27%20r%3D%2714%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27204%27%20cy%3D%27684%27%20r%3D%2714%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27199%27%20cy%3D%27669%27%20r%3D%2714%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27212%27%20cy%3D%27673%27%20r%3D%278%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27668%27%20cy%3D%27760%27%20r%3D%2720%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27687%27%20cy%3D%27774%27%20r%3D%2720%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27680%27%20cy%3D%27796%27%20r%3D%2720%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27656%27%20cy%3D%27796%27%20r%3D%2720%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27649%27%20cy%3D%27774%27%20r%3D%2720%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27668%27%20cy%3D%27780%27%20r%3D%2712%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27897%27%20cy%3D%27640%27%20r%3D%2727%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27923%27%20cy%3D%27659%27%20r%3D%2727%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27913%27%20cy%3D%27689%27%20r%3D%2727%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27881%27%20cy%3D%27689%27%20r%3D%2727%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27871%27%20cy%3D%27659%27%20r%3D%2727%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27897%27%20cy%3D%27667%27%20r%3D%2716%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27360%27%20cy%3D%27616%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27382%27%20cy%3D%27632%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27374%27%20cy%3D%27657%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27346%27%20cy%3D%27657%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27338%27%20cy%3D%27632%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27360%27%20cy%3D%27639%27%20r%3D%2714%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27118%27%20cy%3D%27546%27%20r%3D%2715%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27132%27%20cy%3D%27556%27%20r%3D%2715%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27127%27%20cy%3D%27573%27%20r%3D%2715%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27109%27%20cy%3D%27573%27%20r%3D%2715%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27104%27%20cy%3D%27556%27%20r%3D%2715%27%20fill%3D%27%23c9b6ee%27%2F%3E%3Ccircle%20cx%3D%27118%27%20cy%3D%27561%27%20r%3D%279%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27604%27%20cy%3D%27737%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27627%27%20cy%3D%27754%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27618%27%20cy%3D%27780%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27590%27%20cy%3D%27780%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27581%27%20cy%3D%27754%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27604%27%20cy%3D%27761%27%20r%3D%2714%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27430%27%20cy%3D%27527%27%20r%3D%2727%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27456%27%20cy%3D%27546%27%20r%3D%2727%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27446%27%20cy%3D%27576%27%20r%3D%2727%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27414%27%20cy%3D%27576%27%20r%3D%2727%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27404%27%20cy%3D%27546%27%20r%3D%2727%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27430%27%20cy%3D%27554%27%20r%3D%2716%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27933%27%20cy%3D%27642%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27951%27%20cy%3D%27655%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27944%27%20cy%3D%27676%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27922%27%20cy%3D%27676%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27915%27%20cy%3D%27655%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27933%27%20cy%3D%27661%27%20r%3D%2711%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27922%27%20cy%3D%27664%27%20r%3D%2720%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27941%27%20cy%3D%27678%27%20r%3D%2720%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27934%27%20cy%3D%27700%27%20r%3D%2720%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27910%27%20cy%3D%27700%27%20r%3D%2720%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27903%27%20cy%3D%27678%27%20r%3D%2720%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27922%27%20cy%3D%27684%27%20r%3D%2712%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27236%27%20cy%3D%27530%27%20r%3D%2721%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27256%27%20cy%3D%27545%27%20r%3D%2721%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27249%27%20cy%3D%27568%27%20r%3D%2721%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27223%27%20cy%3D%27568%27%20r%3D%2721%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27216%27%20cy%3D%27545%27%20r%3D%2721%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27236%27%20cy%3D%27551%27%20r%3D%2713%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27516%27%20cy%3D%27558%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27539%27%20cy%3D%27575%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27530%27%20cy%3D%27601%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27502%27%20cy%3D%27601%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27493%27%20cy%3D%27575%27%20r%3D%2724%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27516%27%20cy%3D%27582%27%20r%3D%2714%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27625%27%20cy%3D%27741%27%20r%3D%2714%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27638%27%20cy%3D%27751%27%20r%3D%2714%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27633%27%20cy%3D%27766%27%20r%3D%2714%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27617%27%20cy%3D%27766%27%20r%3D%2714%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27612%27%20cy%3D%27751%27%20r%3D%2714%27%20fill%3D%27%23e79bb0%27%2F%3E%3Ccircle%20cx%3D%27625%27%20cy%3D%27755%27%20r%3D%278%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27761%27%20cy%3D%27539%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27783%27%20cy%3D%27555%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27775%27%20cy%3D%27580%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27747%27%20cy%3D%27580%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27739%27%20cy%3D%27555%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27761%27%20cy%3D%27562%27%20r%3D%2714%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%2767%27%20cy%3D%27662%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%2789%27%20cy%3D%27678%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%2781%27%20cy%3D%27703%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%2753%27%20cy%3D%27703%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%2745%27%20cy%3D%27678%27%20r%3D%2723%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%2767%27%20cy%3D%27685%27%20r%3D%2714%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27343%27%20cy%3D%27714%27%20r%3D%2716%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27358%27%20cy%3D%27725%27%20r%3D%2716%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27353%27%20cy%3D%27743%27%20r%3D%2716%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27333%27%20cy%3D%27743%27%20r%3D%2716%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27328%27%20cy%3D%27725%27%20r%3D%2716%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27343%27%20cy%3D%27730%27%20r%3D%2710%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27422%27%20cy%3D%27724%27%20r%3D%2723%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27444%27%20cy%3D%27740%27%20r%3D%2723%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27436%27%20cy%3D%27765%27%20r%3D%2723%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27408%27%20cy%3D%27765%27%20r%3D%2723%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27400%27%20cy%3D%27740%27%20r%3D%2723%27%20fill%3D%27%23ffffff%27%2F%3E%3Ccircle%20cx%3D%27422%27%20cy%3D%27747%27%20r%3D%2714%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27542%27%20cy%3D%27696%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27560%27%20cy%3D%27709%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27553%27%20cy%3D%27730%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27531%27%20cy%3D%27730%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27524%27%20cy%3D%27709%27%20r%3D%2719%27%20fill%3D%27%23d9648a%27%2F%3E%3Ccircle%20cx%3D%27542%27%20cy%3D%27715%27%20r%3D%2711%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%2790%27%20cy%3D%2756%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27122%27%20cy%3D%2780%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27110%27%20cy%3D%27117%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%2770%27%20cy%3D%27117%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%2758%27%20cy%3D%2780%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%2790%27%20cy%3D%2790%27%20r%3D%2720%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%27200%27%20cy%3D%2716%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27232%27%20cy%3D%2740%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27220%27%20cy%3D%2777%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27180%27%20cy%3D%2777%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27168%27%20cy%3D%2740%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27200%27%20cy%3D%2750%27%20r%3D%2720%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%271100%27%20cy%3D%2766%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271132%27%20cy%3D%2790%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271120%27%20cy%3D%27127%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271080%27%20cy%3D%27127%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271068%27%20cy%3D%2790%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271100%27%20cy%3D%27100%27%20r%3D%2720%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%271000%27%20cy%3D%2711%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271032%27%20cy%3D%2735%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271020%27%20cy%3D%2772%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27980%27%20cy%3D%2772%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%27968%27%20cy%3D%2735%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271000%27%20cy%3D%2745%27%20r%3D%2720%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%2760%27%20cy%3D%27196%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%2792%27%20cy%3D%27220%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%2780%27%20cy%3D%27257%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%2740%27%20cy%3D%27257%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%2728%27%20cy%3D%27220%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%2760%27%20cy%3D%27230%27%20r%3D%2720%27%20fill%3D%27%23c9a24b%27%2F%3E%3Ccircle%20cx%3D%271150%27%20cy%3D%27216%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271182%27%20cy%3D%27240%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271170%27%20cy%3D%27277%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271130%27%20cy%3D%27277%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271118%27%20cy%3D%27240%27%20r%3D%2734%27%20fill%3D%27%23f2c4ce%27%2F%3E%3Ccircle%20cx%3D%271150%27%20cy%3D%27250%27%20r%3D%2720%27%20fill%3D%27%23c9a24b%27%2F%3E%3C%2Fsvg%3E") center / cover; }
    #gallery .post:hover { box-shadow: 0 22px 45px #0007, 0 6px 14px #0005; transform: translateY(-6px); }
    .count { font-size: .8rem; font-weight: normal; }` }));

  const toast = text => {
    document.getElementById('toast')?.remove();
    const t = make('div', { id: 'toast', textContent: text });
    t.setAttribute('role', 'status');
    document.body.append(t);
    setTimeout(() => t.remove(), 2200);
  };

  if (!calm) {
    // Ripple on every button
    addEventListener('pointerdown', e => {
      const b = e.target.closest('button:not(#envelope), nav a, label.btn');
      if (!b) return;
      const r = b.getBoundingClientRect();
      const dot = make('span', { className: 'ripple' });
      dot.style.left = e.clientX - r.left + 'px';
      dot.style.top = e.clientY - r.top + 'px';
      b.append(dot);
      dot.animate([{ scale: 0, opacity: 1 }, { scale: 14, opacity: 0 }], { duration: 600 }).onfinish = () => dot.remove();
    });
    // Shimmering headings
    document.querySelectorAll('h1').forEach(h => h.animate([{ backgroundPosition: '0 0' }, { backgroundPosition: '100% 0' }], { duration: 4000, iterations: Infinity, direction: 'alternate' }));
    // Sparkles that follow the mouse
    let last = 0;
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || e.timeStamp - last < 90) return;
      last = e.timeStamp;
      const s = make('span', { textContent: '✦' });
      s.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;color:#c9a24b;pointer-events:none;z-index:25`;
      document.body.append(s);
      s.animate([{ opacity: 1 }, { opacity: 0, translate: '0 24px', scale: .3 }], { duration: 700 }).onfinish = () => s.remove();
    });
  }

  // Gallery: lightly blurred background picture
  const gallery = document.querySelector('div#gallery');
  if (gallery) {
    const bg = make('div', { id: 'bg' });
    document.body.prepend(bg);
    new MutationObserver(() => gallery.querySelectorAll('.post').forEach(post => {
      if (post.dataset.ready) return;
      post.dataset.ready = '1';
    })).observe(gallery, { childList: true, subtree: true });
    gallery.addEventListener('click', e => { if (e.target.closest('.like')) toast('Like updated ♥'); });
  }

  // Home: live clock of the day
  if (document.getElementById('caption')) {
    const hello = make('p');
    const tick = () => {
      const now = new Date(), h = now.getHours();
      hello.textContent = `${h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'}, dear guest · ${now.toLocaleTimeString()}`;
    };
    tick();
    setInterval(tick, 1000);
    document.querySelector('h1').before(hello);
  }

  // Couple: show favorites only
  const letters = document.getElementById('letters');
  if (letters) {
    let only = false;
    const apply = () => letters.querySelectorAll('article').forEach(a => a.hidden = only && !a.textContent.includes('★'));
    const b = make('button', { textContent: '★ Favorites only', className: 'extra' });
    b.onclick = () => { only = !only; b.textContent = only ? 'Show all' : '★ Favorites only'; apply(); };
    letters.before(b);
    new MutationObserver(apply).observe(letters, { childList: true });
  }

  // Admin: clear all wishes, and count pictures on each post
  const posts = document.getElementById('posts');
  if (posts) {
    const clear = make('button', { textContent: '🧹 Clear all wishes', className: 'extra' });
    clear.onclick = () => {
      if (!confirm('Delete ALL wishes? This cannot be undone.')) return;
      try { localStorage.removeItem('wishes'); } catch (e) {}
      location.reload();
    };
    posts.before(clear);
    new MutationObserver(() => posts.querySelectorAll('article').forEach(card => {
      if (card.querySelector('.count')) return;
      card.querySelector('strong').append(make('span', { className: 'count', textContent: ` · 📷 ${card.querySelectorAll('.thumbs img').length}` }));
    })).observe(posts, { childList: true });
  }
})();

// Centered upload, recent memories, love notes and gallery touches
(() => {
  const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.head.append(make('style', { textContent: `
    label.btn { display: block; width: max-content; margin: 8px auto; }
    button#open.btn { display: block; width: max-content; margin: 12px auto; }
    .panel { max-width: 540px; margin: 24px auto; padding: 18px; background: #fffdf9ee; border: 1px solid #c9a24b; border-radius: 18px; box-shadow: 0 10px 28px #7a5c2e2e; text-align: center; }
    body.dark .panel { background: #342a2a; }
    .strip { display: flex; gap: 10px; overflow-x: auto; padding: 8px 2px; }
    .strip img { flex: none; width: 120px; height: 120px; margin: 0; border-radius: 12px; border-width: 4px; transition: transform .3s; }
    .strip img:hover { transform: rotate(-3deg) scale(1.08); }
    .loved { font-size: .75rem; background: #b23a63; color: white; border-radius: 20px; padding: 3px 10px; }
    .quick { display: flex; gap: 6px; margin-bottom: 8px; }
    .quick button { background: #fdf0f3; border: 1px solid #e6d3a8; border-radius: 30px; padding: 4px 12px; font-size: 1.1rem; cursor: pointer; }` }));

  if (document.getElementById('caption')) {
    const recent = make('section', { className: 'panel' });
    const strip = make('div', { className: 'strip' });
    recent.append(make('h2', { textContent: 'Recent memories' }), strip);
    document.querySelector('footer').before(recent);
    withStore('readonly', store => {
      store.getAll().onsuccess = e => {
        const photos = e.target.result.flatMap(v => v.files || [v.file || v]).slice(-8).reverse();
        if (!photos.length) strip.textContent = 'Your pictures will appear here.';
        photos.forEach(photo => {
          const img = make('img', { src: URL.createObjectURL(photo), alt: 'Recent picture' });
          img.onclick = () => location.href = 'gallery.html';
          strip.append(img);
        });
      };
    });

    const notes = ['Two hearts, one home.', 'Here’s to a lifetime of little joys.', 'Love grows where kindness lives.', 'Today, tomorrow and all the days after.'];
    const note = make('p', { className: 'panel', textContent: notes[0] });
    note.style.font = 'italic 1.2rem Georgia, serif';
    recent.before(note);
    let n = 0;
    setInterval(() => {
      note.textContent = notes[++n % notes.length];
      if (!calm) note.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 800 });
    }, 5000);
  }

  const gallery = document.querySelector('div#gallery');
  if (!gallery) return;
  const likes = post => Number(post.querySelector('.like small')?.textContent || 0);
  const crown = () => {
    const posts = [...gallery.querySelectorAll('.post')];
    const top = Math.max(0, ...posts.map(likes));
    posts.forEach(post => {
      const badge = post.querySelector('.loved');
      const best = top > 0 && likes(post) === top;
      if (best && !badge) post.querySelector('header .menu').before(make('span', { className: 'loved', textContent: '♛ Most loved' }));
      if (!best && badge) badge.remove();
    });
  };
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    reveal.unobserve(entry.target);
    if (!calm) entry.target.animate([{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 600, easing: 'ease-out' });
  }));
  new MutationObserver(() => {
    gallery.querySelectorAll('.post').forEach(post => {
      if (post.querySelector('.quick')) return;
      const row = make('div', { className: 'quick' });
      const form = post.querySelector('.body form');
      ['❤️', '🎉', '😍', '👏'].forEach(emoji => row.append(make('button', {
        type: 'button', textContent: emoji,
        onclick: () => { const input = form.querySelector('.text'); input.value += emoji; input.focus(); }
      })));
      form.before(row);
      reveal.observe(post);
    });
    crown();
  }).observe(gallery, { childList: true });
  gallery.addEventListener('click', e => { if (e.target.closest('.like')) setTimeout(crown); });
})();

// Slideshow of all memories, sharing steps, inbox and admin helpers
(() => {
  const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const button = (textContent, onclick) => make('button', { type: 'button', textContent, onclick, className: 'extra' });
  const allPhotos = done => withStore('readonly', store => {
    store.getAll().onsuccess = e => done(e.target.result.flatMap(v => v.files || [v.file || v]));
  });
  document.head.append(make('style', { textContent: `
    .steps { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin: 24px 12px; }
    .steps div { width: 150px; padding: 16px 10px; background: #fffdf9ee; border: 1px solid #c9a24b; border-radius: 18px; text-align: center; box-shadow: 0 8px 20px #7a5c2e26; transition: transform .3s; }
    .steps div:hover { transform: translateY(-8px) rotate(-2deg); }
    .steps b { display: block; font-size: 2rem; }
    body.dark .steps div { background: #342a2a; }` }));

  if (document.getElementById('caption')) {
    const steps = make('section', { className: 'steps' });
    [['📷', 'Upload your photos'], ['💬', 'Heart and comment'], ['✉️', 'Send a message']].forEach(([icon, text]) => {
      const card = make('div');
      card.append(make('b', { textContent: icon }), text);
      steps.append(card);
    });
    document.querySelector('footer').before(steps);
    if (!calm) setInterval(() => {
      if (document.hidden) return;
      const heart = make('span', { textContent: '♥' });
      heart.style.cssText = `position:fixed;bottom:-30px;left:${Math.random() * 95}vw;color:#e79bb0;font-size:${14 + Math.random() * 18}px;pointer-events:none;z-index:4`;
      document.body.append(heart);
      heart.animate([{ opacity: .8 }, { translate: '0 -110vh', opacity: 0 }], { duration: 7000 }).onfinish = () => heart.remove();
    }, 1200);
  }

  const gallery = document.querySelector('div#gallery');
  if (gallery) {
    gallery.before(button('▶ Play all memories', () => allPhotos(photos => {
      if (!photos.length) return;
      openShow(photos.map(p => URL.createObjectURL(p)), 0);
      document.querySelector('.show [aria-label="Play slideshow"]').click();
    })));
  }

  const letters = document.getElementById('letters');
  if (letters) {
    letters.before(button('⇅ Oldest / newest', () => letters.append(...[...letters.children].reverse())));
    new MutationObserver(() => letters.querySelectorAll('article').forEach(card => {
      if (card.querySelector('.copy')) return;
      const text = card.firstChild.textContent;
      const copy = button('📋 Copy', () => navigator.clipboard?.writeText(text).then(() => copy.textContent = '✔ Copied'));
      copy.classList.add('copy');
      card.append(copy);
      if (!calm) card.animate([{ opacity: 0, translate: '-30px 0' }, { opacity: 1, translate: '0 0' }], { duration: 500 });
    })).observe(letters, { childList: true });
  }

  const posts = document.getElementById('posts');
  if (posts) {
    const jump = make('p');
    [['📊 Dashboard', 'section h2'], ['🖼 Posts', '#posts']].forEach(([label, target]) =>
      jump.append(button(label, () => document.querySelector('#admin ' + target)?.scrollIntoView())));
    jump.append(button('⬇ Download all pictures', () => allPhotos(photos => {
      if (!photos.length || !confirm(`Download ${photos.length} picture(s)?`)) return;
      photos.forEach((photo, i) => setTimeout(() =>
        make('a', { href: URL.createObjectURL(photo), download: `aydalla-${i + 1}.jpg` }).click(), i * 300));
    })));
    document.querySelector('#admin h1').after(jump);
  }
})();
