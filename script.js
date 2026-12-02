const DADOS = {
   nome: "Lucas Caldartt",
   papel: ["desenvolvedor(a) de sistemas", "estudante & builder", "curioso(a) por tecnologia"],
   status: "disponível para projetos",
   bio: "Olá, meu nome é Lucas Caldartt.Faço um curso de formação em desenvolvimento de sistemas.Gosto mais de trabalhar na área do CSS e HTML.",
  
  curriculoUrl: "Currículo de Lucas Gabriel Caldartt.pdf",

   sobre: {
     paragrafo1: "O que me motivou foi mexer em computadores e em sites e gosto de fazer mais a parte do Html e css.",
     paragrafo2: "busco um trabalho na área de informatica.",
     timeline: [
       { data: "2024", texto: "Início do curso de <strong>Desenvolvimento de Sistemas</strong>." },
       { data: "2025", texto: "Primeiro projeto: <strong>Venda de roupas</strong>." },
       { data: "2025", texto: "Segundo projeto: <strong>Alura plus</strong>." },
       { data: "2025", texto: "Primeiro projeto em equipes: <strong>Gordão Games</strong>." },
       { data: "2026", texto: "aprofundamento em javacript <strong>Back end</strong>." },
       { data: "2026", texto: "Terceiro projeto em equipe: <strong>Geo coins</strong>." },
     ]
   },
  
   redes: [
     { nome: "GitHub", url: "https://github.com/lucascaldartt" },
     { nome: "LinkedIn", url: "https://linkedin.com" },
     { nome: "Instagram", url: "https://instagram.com" }
   ],
  
   projetos: [
      {
         versao: "v1.0",
         titulo: "Site de venda de roupas",
         data: "2026",
         descricao: "Site inicial de venda de roupas.",
         tags: ["HTML", "CSS", "JavaScript"],
         imagem: "Captura de tela 2026-11-27 081056.png",
         linkDemo: "https://site-de-venda-de-roupas-psi.vercel.app/",
         linkRepo: "https://github.com/lucascaldartt/site-de-venda-de-roupas"
       },
     {
       versao: "v1.0",
       titulo: "Barbearia",
       data: "2025",
       descricao: "Site inicial de barbearia.",
       tags: ["HTML", "CSS", "JavaScript"],
       imagem: "Captura de tela 2026-12-02 111354.png",
       linkDemo: "https://barbearia-one-tawny.vercel.app/",
       linkRepo: "https://github.com/juniorjoelalves/barbearia"
     },
     {
       versao: "v1.0",
       titulo: "Alura plus",
       data: "2025",
       descricao: "Um site de assinatura do Alura plus.",
       tags: ["HTML", "CSS"],
       imagem: "Captura de tela 2026-11-27 081039.png",
       linkDemo: "https://alura-plus-self-rho.vercel.app/",
       linkRepo: "https://github.com/juniorjoelalves/AluraPlus"
     },
     {
       versao: "v1.4",
       titulo: "Gordão Games",
       data: "2025",
       descricao: "Ainda esta em fase de testes",
       tags: ["HTML", "CSS"],
       imagem: "Captura de tela 2026-11-27 080312.png",
       linkDemo: "https://gord-o-games-04.vercel.app/",
       linkRepo: "https://github.com/juniorjoelalves/Gord-o-Games-04"
     },
     {
       versao: "v1.4",
       titulo: "Geo coins",
       data: "2025",
       descricao: "site de conversão de moedas",
       tags: ["HTML", "CSS"],
       imagem: "Captura de tela 2026-11-27 080349.png",
       linkDemo: "https://geocoins1-xi.vercel.app/",
       linkRepo: "https://github.com/juniorjoelalves/Geocoins"
     }
   ],
  
   skills: [
     { categoria: "Front-end", itens: ["HTML", "CSS", "JavaScript"] },
     { categoria: "Back-end", itens: ["Java", "Python", "PHP"] },
     { categoria: "Dados", itens: ["MySQL", "SQL Server"] },
     { categoria: "Ferramentas", itens: ["Git", "GitHub", "VS Code"] }
   ]
 };


 document.addEventListener("DOMContentLoaded", () => {
   renderConteudo();
   iniciarTema();
   iniciarMenuMobile();
   iniciarTypingEfeito();
   iniciarFiltrosDeProjetos();
   iniciarCopiarEmail();
   iniciarBotaoTopo();
   iniciarLogAnimado();
 });


 function renderConteudo() {
   setText("nav-nome", DADOS.nome);
   setText("destaque-nome", DADOS.nome);
   setText("destaque-bio", DADOS.bio);
   setText("texto-status", DADOS.status);
   setText("rodape-nome", DADOS.nome);
   setText("rodape-ano", new Date().getFullYear());
   document.title = `${DADOS.nome} — Portfólio`;
  
   setText("sobre-paragrafo-1", DADOS.sobre.paragrafo1);
   setText("sobre-paragrafo-2", DADOS.sobre.paragrafo2);
  
   const cv = document.getElementById("contato-curriculo");
   if (cv) cv.href = DADOS.curriculoUrl;
  
   const tl = document.getElementById("sobre-linha-tempo");
   if (tl) {
     tl.innerHTML = DADOS.sobre.timeline.map(item => `
       <li>
         <span class="linha-data">${item.data}</span>
         <span class="linha-texto">${item.texto}</span>
       </li>
     `).join("");
   }
  
   const socialsHtml = DADOS.redes.map(r => `<li><a href="${r.url}" target="_blank" rel="noopener">${r.nome}</a></li>`).join("");
   const destaqueRedes = document.getElementById("destaque-redes");
   if (destaqueRedes) destaqueRedes.innerHTML = socialsHtml;
   const contatoRedes = document.getElementById("contato-redes");
   if (contatoRedes) contatoRedes.innerHTML = socialsHtml;
  
   const timeline = document.getElementById("projetos-linha-tempo");
   if (timeline) {
     timeline.innerHTML = DADOS.projetos.map((p, i) => `
       <article class="projeto" data-tags="${p.tags.join(",").toLowerCase()}">
         <div class="projeto__versao">${p.versao}</div>
         <div class="projeto__info">
           <h3 class="projeto__titulo">${p.titulo}</h3>
           <p class="projeto__meta">${p.data}</p>
           <p class="projeto__descricao">${p.descricao}</p>
           <div class="projeto__tags">
             ${p.tags.map(t => `<span class="etiqueta">${t}</span>`).join("")}
           </div>
           <div class="projeto__links">
             ${p.linkDemo ? `<a href="${p.linkDemo}" target="_blank" rel="noopener">Ver demo</a>` : ""}
             ${p.linkRepo ? `<a href="${p.linkRepo}" target="_blank" rel="noopener">Código</a>` : ""}
           </div>
         </div>
         <div class="projeto__miniatura">
           ${p.imagem ? `<img src="${p.imagem}" alt="Captura de tela de ${p.titulo}">` : `<span>screenshot do projeto</span>`}
         </div>
       </article>
     `).join("");
   }
  
   const tags = new Set();
   DADOS.projetos.forEach(p => p.tags.forEach(t => tags.add(t)));
   const filters = document.getElementById("projetos-filtros");
   if (filters) {
     filters.innerHTML = '<button class="filtro-botao esta-ativo" data-filter="todos">todos</button>' +
       [...tags].map(t => `<button class="filtro-botao" data-filter="${t.toLowerCase()}">${t}</button>`).join("");
   }
  
   const skillsWrap = document.getElementById("habilidades-grupos");
   if (skillsWrap) {
     skillsWrap.innerHTML = DADOS.skills.map(g => `
       <div class="habilidade-grupo">
         <h3>${g.categoria}</h3>
         <div class="habilidade-grupo__tags">
           ${g.itens.map(i => `<span class="habilidade-etiqueta">${i}</span>`).join("")}
         </div>
       </div>
     `).join("");
   }
 }


 function setText(id, value) {
   const el = document.getElementById(id);
   if (el) el.textContent = value;
 }


 function iniciarTema() {
   const btn = document.getElementById("alternar-tema");
   const salvo = localStorage.getItem("portfolio-theme");
   if (salvo) document.documentElement.setAttribute("data-theme", salvo);
  
   if (btn) {
     btn.addEventListener("click", () => {
       const atual = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
       const novo = atual === "light" ? "dark" : "light";
       if (novo === "dark") {
         document.documentElement.removeAttribute("data-theme");
       } else {
         document.documentElement.setAttribute("data-theme", "light");
       }
       localStorage.setItem("portfolio-theme", novo);
     });
   }
 }


 function iniciarMenuMobile() {
   const burger = document.getElementById("menu-hamburguer");
   const links = document.getElementById("menu-links");
  
   if (burger && links) {
     burger.addEventListener("click", () => {
       const aberto = burger.getAttribute("aria-expanded") === "true";
       burger.setAttribute("aria-expanded", String(!aberto));
       links.classList.toggle("esta-aberto");
     });
    
     links.querySelectorAll("a").forEach(a => {
       a.addEventListener("click", () => {
         burger.setAttribute("aria-expanded", "false");
         links.classList.remove("esta-aberto");
       });
     });
   }
 }


 function iniciarTypingEfeito() {
   const el = document.getElementById("texto-cargo");
   const frases = DADOS.papel;
   if (!el) return;
  
   let fraseIdx = 0, charIdx = 0, apagando = false;
  
   function tick() {
     const frase = frases[fraseIdx];
    
     if (!apagando) {
       el.textContent = frase.slice(0, charIdx + 1);
       charIdx++;
       if (charIdx === frase.length) {
         apagando = true;
         setTimeout(tick, 1500);
         return;
       }
     } else {
       el.textContent = frase.slice(0, charIdx - 1);
       charIdx--;
       if (charIdx === 0) {
         apagando = false;
         fraseIdx = (fraseIdx + 1) % frases.length;
       }
     }
     setTimeout(tick, apagando ? 35 : 65);
   }
   tick();
 }


 function iniciarFiltrosDeProjetos() {
   const chips = document.querySelectorAll(".filtro-botao");
   const projetos = document.querySelectorAll(".projeto");
  
   chips.forEach(chip => {
     chip.addEventListener("click", () => {
       chips.forEach(c => c.classList.remove("esta-ativo"));
       chip.classList.add("esta-ativo");
       const filtro = chip.dataset.filter;
      
       projetos.forEach(p => {
         const tags = p.dataset.tags.split(",");
         const mostra = filtro === "todos" || tags.includes(filtro);
         p.classList.toggle("esta-oculto", !mostra);
       });
     });
   });
 }


 function iniciarCopiarEmail() {
   const btn = document.getElementById("copiar-email");
   const label = document.getElementById("copiar-email-texto");
   if (!btn) return;
  
   btn.addEventListener("click", async () => {
     try {
       await navigator.clipboard.writeText(DADOS.email);
       if (label) label.textContent = "E-mail copiado!";
     } catch (e) {
       if (label) label.textContent = DADOS.email;
     }
     setTimeout(() => {
       if (label) label.textContent = "Copiar e-mail";
     }, 2200);
   });
 }


 function iniciarBotaoTopo() {
   const btn = document.getElementById("voltar-topo");
   if (!btn) return;
   btn.addEventListener("click", () => {
     window.scrollTo({ top: 0, behavior: "smooth" });
   });
 }


 function iniciarLogAnimado() {
   const linhas = DADOS.projetos.slice(-3).map(p => `> deploy ${p.titulo.toLowerCase().replace(/\s+/g, "-")} ok`);
   const ids = ["linha-log-1", "linha-log-2", "linha-log-3"];
  
   ids.forEach((id, i) => {
     const el = document.getElementById(id);
     if (el && linhas[i]) {
       setTimeout(() => {
         el.textContent = linhas[i];
       }, 900 + i * 450);
     }
   });
 }


