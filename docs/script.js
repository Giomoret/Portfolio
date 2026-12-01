/* =============================================
   PORTFÓLIO — Giovanni Moretto — script.js
   ============================================= */

// ── DADOS ──────────────────────────────────────
const dadosFormacao = [
    { periodo: "2025 – 2027", titulo: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec São José dos Campos", descricao: "Curso superior tecnológico com foco em desenvolvimento de software, banco de dados, engenharia de sistemas e metodologias ágeis." },
    { periodo: "2022 – 2025 (interrompido)", titulo: "Ciência da Computação", instituicao: "Instituto Federal Catarinense — Blumenau", descricao: "Formação em fundamentos da computação, algoritmos, estruturas de dados e programação de sistemas." }
];

const dadosCursos = [
    { nome: "Desenvolvimento Orientado a Objetos com Python", categoria: "programacao", carga: "10h", ano: "2024", instituicao: "Fundação Bradesco" },
    { nome: "Introdução à Programação Orientada a Objetos (POO)", categoria: "programacao", carga: "5h", ano: "2024", instituicao: "Fundação Bradesco" },
    { nome: "Modelagem de Dados", categoria: "dados", carga: "8h", ano: "2024", instituicao: "Fundação Bradesco" },
    { nome: "Crie um Site com HTML, CSS e JavaScript", categoria: "web", carga: "2h", ano: "2024", instituicao: "Fundação Bradesco" },
    { nome: "TOEIC Listening & Reading — 860 pts", categoria: "outros", carga: "—", ano: "2025", instituicao: "ETS Global" }
];

const dadosProjetos = [
    { emoji: "🏥", semestre: "1º Semestre Fatec", nome: "Sistema de Gestão de Atestados Médicos", descricao: "Sistema web para registro e gestão de atestados médicos de alunos, facilitando a comunicação entre estudantes e a coordenação acadêmica. Também apoia a avaliação contínua de equipes ágeis. Atuei como Scrum Master.", tecnologias: ["HTML", "CSS", "JavaScript", "Scrum"], link: null },
    { emoji: "📋", semestre: "2º Semestre Fatec", nome: "Aplicação de Gestão de PDIs", descricao: "Aplicação Java Desktop integrada a banco de dados para centralizar e otimizar a gestão de Planos de Desenvolvimento Individual. Concluímos todas as entregas antes do prazo previsto. Atuei no backend e frontend com JavaFX.", tecnologias: ["Java", "JavaFX", "MySQL", "JDBC"], link: null }
];

const dadosTechSkills = [
    { nome: "Python / Python Flask", nivel: 80, label: "Avançado", grupo: "Backend" },
    { nome: "Java / JavaFX", nivel: 75, label: "Avançado", grupo: "Backend" },
    { nome: "C++", nivel: 65, label: "Intermediário", grupo: "Backend" },
    { nome: "JavaScript", nivel: 70, label: "Intermediário", grupo: "Frontend" },
    { nome: "HTML & CSS", nivel: 70, label: "Intermediário", grupo: "Frontend" },
    { nome: "MySQL", nivel: 72, label: "Intermediário", grupo: "Banco de Dados" },
    { nome: "Git & GitHub", nivel: 78, label: "Avançado", grupo: "Versionamento" },
    { nome: "Jira / Trello", nivel: 70, label: "Intermediário", grupo: "Gestão" },
    { nome: "AWS", nivel: 40, label: "Básico", grupo: "Cloud" }
];

const dadosSoftSkills = [
    { nome: "Proatividade", icone: "🚀" },
    { nome: "Foco em Soluções e Resultados", icone: "🎯" },
    { nome: "Aprendizado Rápido", icone: "⚡" },
    { nome: "Comunicação Clara", icone: "💬" },
    { nome: "Adaptabilidade", icone: "🔄" },
    { nome: "Raciocínio Lógico", icone: "🧩" },
    { nome: "Trabalho em Equipe", icone: "🤝" },
    { nome: "Scrum Master", icone: "📌" }
];

const dadosIdiomas = [
    { idioma: "Inglês", nivel: "Fluente / Avançado", icone: "🇺🇸", obs: "TOEIC 860 pts (maio/2025)" },
    { idioma: "Italiano", nivel: "Básico / Iniciante", icone: "🇮🇹", obs: "" },
    { idioma: "Português", nivel: "Nativo", icone: "🇧🇷", obs: "" }
];

const dadosLinks = [
    { nome: "GitHub", icone: "fa-brands fa-github", url: "https://github.com/Giomoret", cor: "#f0f6fc" },
    { nome: "LinkedIn", icone: "fa-brands fa-linkedin", url: "https://www.linkedin.com/in/giovanni-moretto-02b754271/", cor: "#0077b5" },
    { nome: "E-mail", icone: "fa-solid fa-envelope", url: "mailto:moretto.gio@gmail.com", cor: "#ea4335" },
    { nome: "WhatsApp", icone: "fa-brands fa-whatsapp", url: "https://wa.me/5512988040244", cor: "#25d366" }
];

// ── SAUDAÇÃO ─────────────────
function obterSaudacao() {
    const hora = new Date().getHours();
    let periodo;
    if (hora >= 5 && hora < 12) periodo = "manha";
    else if (hora >= 12 && hora < 18) periodo = "tarde";
    else if (hora >= 18 && hora < 23) periodo = "noite";
    else periodo = "madrugada";

    switch (periodo) {
        case "manha": return "☀️ Bom dia! Bem-vindo ao portfólio!";
        case "tarde": return "🌤 Boa tarde! Bem-vindo ao portfólio!";
        case "noite": return "🌙 Boa noite! Bem-vindo ao portfólio!";
        default: return "🌑 Boa madrugada! Bem-vindo ao portfólio!";
    }
}

function exibirSaudacao() {
    const el = document.getElementById("greeting-text");
    if (el) el.textContent = obterSaudacao();
}

// ── RENDERIZAÇÃO ─────────────
function renderizarFormacao() {
    const c = document.getElementById("timeline-container");
    if (!c) return;
    for (const item of dadosFormacao) {
        const d = document.createElement("div");
        d.className = "timeline-item";
        d.innerHTML = `<div class="timeline-dot"></div><p class="timeline-period mono">${item.periodo}</p><h3 class="timeline-title">${item.titulo}</h3><p class="timeline-institution">${item.instituicao}</p><p class="timeline-desc">${item.descricao}</p>`;
        c.appendChild(d);
    }
    observarAnimacao(".timeline-item");
}

function filtrarCursos(categoria) {
    if (categoria === "todos") return dadosCursos;
    return dadosCursos.filter(curso => curso.categoria === categoria);
}

function renderizarCursos(filtro = "todos") {
    const c = document.getElementById("courses-container");
    if (!c) return;
    c.innerHTML = "";
    const lista = filtrarCursos(filtro);
    for (const curso of lista) {
        const card = document.createElement("div");
        card.className = "course-card";
        card.innerHTML = `<p class="course-category mono">${curso.categoria}</p><h4 class="course-name">${curso.nome}</h4><p class="course-meta">${curso.instituicao}</p><p class="course-meta">${curso.carga} · ${curso.ano}</p>`;
        c.appendChild(card);
    }
}

function renderizarProjetos() {
    const c = document.getElementById("projects-container");
    if (!c) return;
    for (const p of dadosProjetos) {
        const card = document.createElement("div");
        card.className = "project-card";
        const tags = p.tecnologias.map(t => `<span class="tag">${t}</span>`).join("");
        const linkHTML = p.link ? `<a href="${p.link}" class="project-link" target="_blank">→ Ver projeto</a>` : `<span class="project-link" style="color:var(--text-dim)">Projeto Acadêmico</span>`;
        card.innerHTML = `<div class="project-header"><div class="project-semestre mono">${p.semestre}</div><span class="project-emoji">${p.emoji}</span><h3 class="project-title">${p.nome}</h3><p class="project-desc">${p.descricao}</p></div><div class="project-body"><div class="project-tags">${tags}</div>${linkHTML}</div>`;
        c.appendChild(card);
    }
}

function renderizarTechSkills() {
    const c = document.getElementById("tech-skills-container");
    if (!c) return;
    let i = 0;
    while (i < dadosTechSkills.length) {
        const s = dadosTechSkills[i];
        const card = document.createElement("div");
        card.className = "skill-card";
        card.innerHTML = `<div class="skill-info"><span class="skill-label">${s.nome}</span><span class="skill-grupo mono">${s.grupo}</span></div><div class="skill-bar-track"><div class="skill-bar-fill" data-nivel="${s.nivel}"></div></div><span class="skill-level">${s.label}</span>`;
        c.appendChild(card);
        i++;
    }
    animarBarras();
}

function renderizarSoftSkills() {
    const c = document.getElementById("soft-skills-container");
    if (!c) return;
    for (const s of dadosSoftSkills) {
        const card = document.createElement("div");
        card.className = "soft-skill-card";
        card.innerHTML = `<span class="soft-icon">${s.icone}</span><span class="soft-label">${s.nome}</span>`;
        c.appendChild(card);
    }
}

function renderizarIdiomas() {
    const c = document.getElementById("idiomas-container");
    if (!c) return;
    for (const item of dadosIdiomas) {
        const card = document.createElement("div");
        card.className = "idioma-card";
        card.innerHTML = `<span class="idioma-flag">${item.icone}</span><div><p class="idioma-nome">${item.idioma}</p><p class="idioma-nivel mono">${item.nivel}</p>${item.obs ? `<p class="idioma-obs mono">${item.obs}</p>` : ''}</div>`;
        c.appendChild(card);
    }
}

function renderizarLinks() {
    const c = document.getElementById("links-container");
    if (!c) return;
    c.innerHTML = "";
    for (const link of dadosLinks) {
        const a = document.createElement("a");
        a.className = "link-card";
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.style.setProperty('--cor-marca', link.cor);
        a.innerHTML = `<i class="${link.icone} link-icon"></i><span class="link-name mono">${link.nome}</span>`;
        c.appendChild(a);
    }
}

// ── FORMULÁRIO ─────────────────────────
function validarFormulario() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const feedback = document.getElementById("form-feedback");

    feedback.className = "form-feedback"; // Reseta classes

    if (nome === "") {
        exibirFeedback(feedback, "error", "❌ Por favor, preencha seu nome.");
        return false;
    } else if (email === "") {
        exibirFeedback(feedback, "error", "❌ Por favor, informe seu e-mail.");
        return false;
    } else if (!validarEmail(email)) {
        exibirFeedback(feedback, "error", "❌ E-mail inválido. Verifique e tente novamente.");
        return false;
    } else if (mensagem === "") {
        exibirFeedback(feedback, "error", "❌ Por favor, escreva uma mensagem.");
        return false;
    } else if (mensagem.length < 10) {
        exibirFeedback(feedback, "error", "❌ Mensagem muito curta. Mínimo de 10 caracteres.");
        return false;
    } else {
        exibirFeedback(feedback, "success", "✅ Mensagem enviada! Em breve entrarei em contato.");
        limparFormulario();
        return true;
    }
}

function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function exibirFeedback(el, tipo, msg) {
    el.classList.add(tipo);
    el.textContent = msg;
    setTimeout(() => {
        el.textContent = "";
        el.classList.remove(tipo);
    }, 5000);
}

function limparFormulario() {
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mensagem").value = "";
}

// ── SUPORTE ──────────────────────────────────────
function animarBarras() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll(".skill-bar-fill");
                fills.forEach(fill => fill.style.width = fill.getAttribute("data-nivel") + "%");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    const c = document.getElementById("tech-skills-container");
    if (c) observer.observe(c);
}

function observarAnimacao(seletor) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add("visible");
        });
    }, { threshold: 0.15 });
    document.querySelectorAll(seletor).forEach(el => observer.observe(el));
}

function configurarHamburger() {
    const btn = document.getElementById("hamburger");
    const menu = document.getElementById("nav-links");
    if (!btn || !menu) return;
    btn.addEventListener("click", () => menu.classList.toggle("open"));
    menu.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => menu.classList.remove("open"));
    });
}

function configurarNavAtivo() {
    const secoes = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    window.addEventListener("scroll", () => {
        let atual = "";
        secoes.forEach(s => { if (window.scrollY + 120 >= s.offsetTop) atual = s.id; });
        navLinks.forEach(l => {
            l.classList.remove("active");
            if (l.getAttribute("href") === "#" + atual) l.classList.add("active");
        });
    });
}

function configurarFiltros() {
    const btns = document.querySelectorAll(".filter-btn");
    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            btns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderizarCursos(btn.getAttribute("data-filter"));
        });
    });
}

function definirAnoPie() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
}

// ── INICIALIZAR ──────────────────────────────────
function inicializar() {
    exibirSaudacao();
    renderizarFormacao();
    renderizarCursos("todos");
    renderizarProjetos();
    renderizarTechSkills();
    renderizarSoftSkills();
    renderizarIdiomas();
    renderizarLinks();
    configurarHamburger();
    configurarNavAtivo();
    configurarFiltros();
    definirAnoPie();
}

document.addEventListener("DOMContentLoaded", inicializar);