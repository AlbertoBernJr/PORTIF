
// =============================================
// 🧠 LÓGICA DE RENDERIZAÇÃO
// =============================================
// Não é necessário editar este arquivo para adicionar projetos.
// Ele consome `projects` (de projects.js) e constrói a interface.

const nav          = document.getElementById('projectNav');
const titleEl      = document.getElementById('projectTitle');
const descEl       = document.getElementById('projectDescription');
const empty        = document.getElementById('emptyState');
const tabsEl       = document.getElementById('tabs');
const detailsEl    = document.getElementById('detailsPanel');
const previewPanel = document.getElementById('previewPanel');
const videoPanel   = document.getElementById('videoPanel');
const imagesEl     = document.getElementById('imagesPanel');

const titleBar    = document.getElementById('titleBar');
const projectBody = document.getElementById('projectBody');
const aboutPanel  = document.getElementById('aboutPanel');
const aboutNav    = document.getElementById('aboutNav');

const SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M21 14v7H3V3h7"/></svg>';

const byId = new Map(projects.map(p => [p.id, p]));
let current = null;

// Resolve caminho relativo (ex: 'fotos/01.png') contra o folder do projeto.
function imageUrl(p, path) {
    if (/^https?:\/\//i.test(path)) return path;
    const base = p.folder.endsWith('/') ? p.folder : p.folder + '/';
    try {
        return new URL(path, base).href;
    } catch {
        return base + path;
    }
}

// Detecta YouTube/Vimeo e devolve a URL de embed; caso contrário, retorna player de vídeo.
function videoEmbed(url) {
    if (!url) return null;
    const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
    if (yt) return { type: 'iframe', src: 'https://www.youtube.com/embed/' + yt[1] };
    const vm = url.match(/vimeo\.com\/(\d+)/);
    if (vm) return { type: 'iframe', src: 'https://player.vimeo.com/video/' + vm[1] };
    return { type: 'video', src: url };
}

// ===== PRÉVIA (iframe) =====
function renderPreviewTab(p) {
    previewPanel.innerHTML = '';
    if (!p.preview || !p.folder) return;

    let src = p.folder;
    try { src = new URL(p.folder).href; } catch {}

    const wrap = document.createElement('div');
    wrap.className = 'preview-wrap';

    const openLink = document.createElement('a');
    openLink.className = 'preview-open';
    openLink.href = src;
    openLink.target = '_blank';
    openLink.rel = 'noopener noreferrer';
    openLink.title = 'Abrir em nova aba';
    openLink.innerHTML = SVG_OPEN + '<span>Abrir em nova aba</span>';

    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = 'Prévia: ' + p.name;
    iframe.loading = 'lazy';
    iframe.setAttribute('allowfullscreen', '');

    wrap.append(openLink, iframe);
    previewPanel.appendChild(wrap);
}

// ===== VÍDEO =====
function renderVideoTab(p) {
    videoPanel.innerHTML = '';
    const v = videoEmbed(p.video);
    if (!v) {
        videoPanel.innerHTML = '<div class="empty-state inline"><div><h3>Sem vídeo cadastrado</h3><p>Este projeto ainda não tem um vídeo de demonstração.</p></div></div>';
        return;
    }
    const wrap = document.createElement('div');
    wrap.className = 'video-wrap';
    const el = document.createElement(v.type === 'iframe' ? 'iframe' : 'video');
    el.src = v.src;
    if (v.type === 'iframe') {
        el.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        el.allowFullscreen = true;
        el.title = 'Vídeo do projeto';
    } else {
        el.controls = true;
        el.preload = 'metadata';
    }
    wrap.append(el);
    videoPanel.append(wrap);
}

// ===== DETALHES =====
function renderDetailsTab(p) {
    detailsEl.innerHTML = '';
    const has = p.details || (p.highlights && p.highlights.length) || p.repo;
    if (!has) {
        detailsEl.innerHTML = '<div class="empty-state inline"><div><h3>Sem detalhes cadastrados</h3><p>Este projeto ainda não tem informações adicionais.</p></div></div>';
        return;
    }
    const div = document.createElement('div');
    div.className = 'details-panel';

    if (p.details) {
        const h = document.createElement('h3');
        h.textContent = 'Sobre o projeto';
        div.append(h);

        const paragraphs = Array.isArray(p.details) ? p.details : [p.details];
        for (const text of paragraphs) {
            const para = document.createElement('p');
            para.textContent = text;
            div.append(para);
        }
    }
    if (p.highlights && p.highlights.length) {
        const h = document.createElement('h3'); h.textContent = 'Funcionalidades principais';
        const ul = document.createElement('ul');
        for (const item of p.highlights) {
            const li = document.createElement('li'); li.textContent = item; ul.append(li);
        }
        div.append(h, ul);
    }
    if (p.repo) {
        const h = document.createElement('h3'); h.textContent = 'Links';
        const links = document.createElement('div'); links.className = 'details-links';
        const a = document.createElement('a');
        a.className = 'btn';
        a.href = p.repo;
        a.target = '_blank';
        a.rel = 'noopener';
        a.innerHTML = ICONS.folder + 'Ver código no GitHub';
        links.append(a);
        div.append(h, links);
    }
    detailsEl.append(div);
}

// ===== IMAGENS =====
function renderImagesTab(p) {
    imagesEl.innerHTML = '';
    if (!p.images || !p.images.length) {
        imagesEl.innerHTML = '<div class="empty-state inline"><div><h3>Sem imagens cadastradas</h3><p>Este projeto ainda não tem screenshots.</p></div></div>';
        return;
    }

    const total = p.images.length;
    let index = 0;

    const gallery = document.createElement('div');
    gallery.className = 'gallery';
    gallery.setAttribute('tabindex', '0');
    gallery.setAttribute('aria-label', 'Galeria de screenshots');

    const slides = document.createElement('div');
    slides.className = 'gallery-slides';

    p.images.forEach((path, i) => {
        const slide = document.createElement('div');
        slide.className = 'gallery-slide';
        const img = document.createElement('img');
        img.src = imageUrl(p, path);
        img.alt = `Screenshot ${i + 1} de ${total}`;
        img.loading = i === 0 ? 'eager' : 'lazy';
        slide.appendChild(img);
        slides.appendChild(slide);
    });

    const btnPrev = document.createElement('button');
    btnPrev.className = 'gallery-btn prev';
    btnPrev.type = 'button';
    btnPrev.setAttribute('aria-label', 'Imagem anterior');
    btnPrev.innerHTML = '&#10094;';

    const btnNext = document.createElement('button');
    btnNext.className = 'gallery-btn next';
    btnNext.type = 'button';
    btnNext.setAttribute('aria-label', 'Próxima imagem');
    btnNext.innerHTML = '&#10095;';

    const indicators = document.createElement('div');
    indicators.className = 'gallery-indicators';
    const dots = [];
    p.images.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'gallery-indicator' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Ir para imagem ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        indicators.appendChild(dot);
        dots.push(dot);
    });

    const counter = document.createElement('div');
    counter.className = 'gallery-counter';
    counter.textContent = `1 / ${total}`;

    function update() {
        slides.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
        counter.textContent = `${index + 1} / ${total}`;
    }

    function goTo(i) {
        index = (i + total) % total;
        update();
    }

    btnPrev.addEventListener('click', () => goTo(index - 1));
    btnNext.addEventListener('click', () => goTo(index + 1));

    gallery.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(index - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
    });

    gallery.append(slides, btnPrev, btnNext, indicators, counter);
    imagesEl.appendChild(gallery);
    update();
}

// ===== ABAS =====
function renderTabs(p) {
    tabsEl.innerHTML = '';
    // Ordem fixa: Detalhes → Prévia → Vídeo → Imagens.
    // Cada aba só aparece se sua condição for verdadeira.
    const defs = [
        { key: 'details', label: 'Detalhes', enabled: true },
        { key: 'preview', label: 'Prévia',   enabled: !!(p.preview && p.folder) },
        { key: 'video',   label: 'Vídeo',    enabled: !!p.video },
        { key: 'images',  label: 'Imagens',  enabled: !!(p.images && p.images.length) }
    ].filter(d => d.enabled);

    for (const d of defs) {
        const btn = document.createElement('button');
        btn.className = 'tab' + (d.key === 'details' ? ' active' : '');
        btn.textContent = d.label;
        btn.dataset.tab = d.key;
        btn.setAttribute('role', 'tab');
        btn.addEventListener('click', () => switchTab(d.key));
        tabsEl.append(btn);
    }
}

function switchTab(key) {
    for (const t of tabsEl.querySelectorAll('.tab')) {
        t.classList.toggle('active', t.dataset.tab === key);
    }
    for (const panel of document.querySelectorAll('.tab-panel')) {
        panel.classList.toggle('active', panel.dataset.panel === key);
    }
}

// ===== NAVEGAÇÃO ENTRE TELAS =====
function showAbout() {
    current = null;
    aboutPanel.hidden = false;
    titleBar.hidden = true;
    projectBody.hidden = true;
    aboutNav.classList.add('active');
    for (const btn of nav.querySelectorAll('button')) {
        btn.classList.remove('active');
        btn.removeAttribute('aria-current');
    }
    history.replaceState(null, '', '#about');
}

function loadProject(p) {
    current = p;
    aboutPanel.hidden = true;
    titleBar.hidden = false;
    projectBody.hidden = false;
    aboutNav.classList.remove('active');

    titleEl.textContent = p.name;
    descEl.textContent = p.description;
    empty.hidden = true;

    renderTabs(p);
    renderDetailsTab(p);
    renderPreviewTab(p);
    renderVideoTab(p);
    renderImagesTab(p);

    switchTab('details');
    setActive(p.id);
    history.replaceState(null, '', '#' + p.id);
}

function setActive(id) {
    for (const btn of nav.querySelectorAll('button')) {
        const on = btn.dataset.id === id;
        btn.classList.toggle('active', on);
        if (on) btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');
    }
}

// ===== SIDEBAR =====
function renderNav() {
    const frag = document.createDocumentFragment();

    for (const p of projects) {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.id = p.id;

        const header = document.createElement('div');
        header.className = 'project-header';

        if (p.iconSvg) {
            const icon = document.createElement('span');
            icon.className = 'project-icon';
            icon.innerHTML = p.iconSvg;
            icon.setAttribute('aria-hidden', 'true');
            header.append(icon);
        }

        const name = document.createElement('span');
        name.className = 'project-name';
        name.textContent = p.name;
        header.append(name);

        const desc = document.createElement('span');
        desc.className = 'project-desc';
        desc.textContent = p.description;

        btn.append(header, desc);

        if (p.tech && p.tech.length) {
            const tags = document.createElement('div');
            tags.className = 'project-tags';
            for (const t of p.tech) {
                const tag = document.createElement('span');
                tag.className = 'tag';
                tag.textContent = t;
                tags.append(tag);
            }
            btn.append(tags);
        }

        btn.addEventListener('click', () => loadProject(p));
        li.append(btn);
        frag.append(li);
    }
    nav.append(frag);
}

// ===== INIT =====
renderNav();
aboutNav.addEventListener('click', showAbout);

const hash = location.hash.replace(/^#/, '');
if (hash === 'about' || !hash) {
    showAbout();
} else if (byId.has(hash)) {
    loadProject(byId.get(hash));
} else {
    showAbout();
}
