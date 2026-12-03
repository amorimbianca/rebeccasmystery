/**
 * Rebecca's Mystery — Script Principal (Etapa 05 - Animações e Microinterações Cinematográficas)
 * Preloader cinematográfico, Parallax suave, Scroll Reveal sequencial,
 * Modais com trap de foco, Web Audio API e acessibilidade WCAG.
 */

document.addEventListener("DOMContentLoaded", () => {
  initThemeManager();
  initCinemaPreloader();
  initHeroInteractiveGradient();
  initHeroParticles();
  initMobileMenu();
  initScrollReveal();
  initModals();
  initAudioToggle();
  initReducedMotion();
  initKeyboardAccessibility();
  initScrollSystem();
});

/* ==========================================================================
   1. ABERTURA CINEMATOGRÁFICA COM GSAP DRAWSVG (PROMPT 12)
   - Fundo vinho profundo: #160F14
   - Momento 1: Arco ornamental superior desenhado com elegância e fluidez
   - Momento 2: Estrela central superior, estrelas laterais e arco inferior
   - Momento 3: Contornos do monograma RM (R primeiro com curvas nobres, depois M)
   - Momento 4: Finalização dos caminhos SVG e revelação suave da logo original PNG
   - Saída: Pausa contemplativa, redução sutil de escala e transição graciosa para o site
   ========================================================================== */
function initCinemaPreloader() {
  const intro = document.getElementById("cinema-intro");
  if (!intro) return;

  const skipBtn = document.getElementById("intro-skip-btn");
  const logoStage = document.getElementById("intro-logo-stage");
  const logoSvg = document.getElementById("logo-rm-svg");
  const logoPng = document.getElementById("intro-logo-png");

  // Caminhos das 4 etapas de desenho
  const arcTopPaths = document.querySelectorAll("#draw-arc-top .draw-path");
  const starCenterPath = document.querySelectorAll("#draw-star-center .draw-path");
  const starsLateralPaths = document.querySelectorAll("#draw-stars-lateral .draw-path");
  const arcBottomPaths = document.querySelectorAll("#draw-arc-bottom .draw-path");
  const letterRPaths = document.querySelectorAll("#draw-monogram-r .draw-path");
  const letterMPaths = document.querySelectorAll("#draw-monogram-m .draw-path");
  const allSvgPaths = document.querySelectorAll("#logo-rm-svg .draw-path");

  // Hero elements para revelação sequencial pós-intro
  // Alvo visual no wrapper externo (.ref-hero-visual-col) para nunca sobrescrever
  // o transform do Parallax em .ref-hero-keyart-portal
  const heroTitle = document.querySelector(".ref-hero-title");
  const heroBadge = document.querySelector(".ref-lead-tag");
  const heroBanner = document.querySelector(".ref-headline-banner");
  const heroDesc = document.querySelector(".ref-hero-desc");
  const heroActions = document.querySelector(".ref-hero-action-row");
  const heroVisual = document.querySelector(".ref-hero-visual-col");

  // Função para encerrar e remover overlay
  const completeIntro = () => {
    document.body.style.overflow = "";
    intro.classList.add("intro-complete");
    sessionStorage.setItem("rm_intro_seen", "true");
    if (typeof gsap !== "undefined") {
      gsap.to([heroBadge, heroTitle, heroBanner, heroDesc, heroActions, heroVisual].filter(Boolean), {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.35,
        overwrite: "auto",
        clearProps: "transform"
      });
    }
    setTimeout(() => {
      if (intro && intro.parentNode) {
        intro.remove();
      }
    }, 850);
  };

  // Se o usuário prefere redução de movimento ou já visualizou nesta sessão
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.body.classList.contains("reduce-motion");
  const alreadySeen = sessionStorage.getItem("rm_intro_seen") === "true";

  if (prefersReduced || alreadySeen) {
    completeIntro();
    return;
  }

  // Previne rolagem durante a abertura cinematográfica
  document.body.style.overflow = "hidden";

  // Se o GSAP não estiver disponível, fallback gracioso
  if (typeof gsap === "undefined") {
    setTimeout(completeIntro, 2500);
    return;
  }

  // Listener do botão Pular Intro
  let mainTl = null;
  if (skipBtn) {
    skipBtn.addEventListener("click", () => {
      if (mainTl) mainTl.kill();
      gsap.to(intro, {
        opacity: 0,
        duration: 0.45,
        ease: "power2.out",
        onComplete: completeIntro
      });
    });
  }

  // Estado inicial dos elementos da Hero para revelação coreografada
  gsap.set([heroBadge, heroTitle, heroBanner, heroDesc, heroActions].filter(Boolean), {
    opacity: 0,
    y: 25
  });
  if (heroVisual) {
    gsap.set(heroVisual, { opacity: 0, scale: 0.96, y: 24 });
  }

  // Configuração inicial de todos os traços SVG para desenho com DrawSVG
  gsap.set(allSvgPaths, {
    drawSVG: "0%",
    opacity: 0.95
  });
  gsap.set(logoPng, {
    opacity: 0,
    scale: 0.99
  });
  gsap.set(logoStage, {
    opacity: 1,
    scale: 0.98
  });

  // Timeline Master do GSAP com DrawSVGPlugin
  // Calibração de tempo estrita conforme Prompt 13:
  // Entrada do fundo: 0,15s
  // Desenho dos ornamentos: 0,55s
  // Desenho do monograma RM: 0,75s
  // Revelação da logo original: 0,35s
  // Pequena pausa: 0,30s
  // Transição para o site: 0,45s (Duração total ~ 2,55s)
  mainTl = gsap.timeline({
    onComplete: completeIntro
  });

  mainTl
    // Entrada rápida e suave do palco
    .to(logoStage, {
      scale: 1,
      duration: 0.15,
      ease: "power2.out"
    })

    // ==========================================
    // ETAPA 1: Desenho dos Ornamentos (Duração: 0,55s)
    // Arco superior, estrelas e arco inferior em sequência ágil e contínua
    // ==========================================
    .to(arcTopPaths, {
      drawSVG: "100%",
      duration: 0.35,
      ease: "power2.out"
    })
    .to(starCenterPath, {
      drawSVG: "100%",
      duration: 0.22,
      ease: "power2.out"
    }, "-=0.2")
    .to(starsLateralPaths, {
      drawSVG: "100%",
      duration: 0.25,
      stagger: 0.04,
      ease: "power2.out"
    }, "-=0.18")
    .to(arcBottomPaths, {
      drawSVG: "100%",
      duration: 0.35,
      stagger: 0.05,
      ease: "power2.out"
    }, "-=0.22")

    // ==========================================
    // ETAPA 2: Desenho do Monograma RM (Duração: 0,75s)
    // R desenhado primeiro de forma fluida, seguido imediatamente por M
    // ==========================================
    .to(letterRPaths, {
      drawSVG: "100%",
      duration: 0.45,
      stagger: 0.08,
      ease: "power2.out"
    }, "-=0.08")
    .to(letterMPaths, {
      drawSVG: "100%",
      duration: 0.38,
      ease: "power2.out"
    }, "-=0.15")

    // ==========================================
    // ETAPA 3: Revelação da Logo Original (Duração: 0,35s)
    // Logo PNG surge com textura e fidelidade absolutas
    // ==========================================
    .to(logoPng, {
      opacity: 1,
      duration: 0.35,
      ease: "power1.out"
    })
    .to(logoSvg, {
      opacity: 0,
      duration: 0.25,
      ease: "power1.in"
    }, "<")

    // ==========================================
    // ETAPA 4: Pequena Pausa (Duração: 0,30s)
    // ==========================================
    .to(logoPng, {
      scale: 0.98,
      duration: 0.30,
      ease: "none"
    })

    // ==========================================
    // ETAPA 5: Transição para o Site (Duração: 0,45s)
    // Desaparecimento da intro e revelação simultânea da Hero
    // ==========================================
    .to(intro, {
      opacity: 0,
      duration: 0.45,
      ease: "power2.out"
    })

    // Revelação coreografada dos elementos da Hero Section
    .to(
      heroVisual,
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.65,
        ease: "power3.out"
      },
      "-=0.35"
    )
    .to(
      [heroBadge, heroTitle, heroBanner, heroDesc, heroActions].filter(Boolean),
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out"
      },
      "-=0.45"
    );
}

/* ==========================================================================
   2. MENU MOBILE ACESSÍVEL
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!toggleBtn || !navMenu) return;

  const toggleMenu = () => {
    const isOpen = navMenu.classList.contains("open");
    if (isOpen) {
      navMenu.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      toggleBtn.focus();
    } else {
      navMenu.classList.add("open");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      const firstLink = navMenu.querySelector(".nav-link");
      if (firstLink) firstLink.focus();
    }
  };

  toggleBtn.addEventListener("click", toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("open")) {
        toggleMenu();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      toggleMenu();
    }
  });
}

/* ==========================================================================
   3. SCROLL REVEAL COM STAGGER NATURAL
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.body.classList.contains("reduce-motion")) {
    reveals.forEach(el => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -24px 0px"
  });

  reveals.forEach(el => observer.observe(el));
}

/* ==========================================================================
   4. SISTEMA UNIFICADO DE SCROLL CONTÍNUO, NAVEGAÇÃO E PARALLAX DA HERO
   Um único listener passivo de scroll sincronizado com requestAnimationFrame:
   - Navegação vertical contínua natural com rolagem suave pelas âncoras
   - Controla o Parallax multicamadas sutil da Hero
   - Sincroniza Header (.scrolled) e ScrollSpy com destaque discreto no menu
   - Pausa o Marquee automaticamente quando fora do viewport
   ========================================================================== */
function initScrollSystem() {
  const header = document.querySelector(".site-header");
  const mainContent = document.getElementById("main-content");
  const heroSection = document.querySelector(".section-hero-ref");
  const marqueeStrip = document.querySelector(".ref-marquee-strip");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const heroBg = heroSection ? heroSection.querySelector(".hero-parallax-bg") : null;
  const heroTextCol = heroSection ? heroSection.querySelector(".ref-hero-text-col") : null;
  const heroPortal = heroSection ? heroSection.querySelector(".ref-hero-keyart-portal") : null;
  const heroEditorialImg = heroSection ? heroSection.querySelector(".hero-editorial-img") : null;

  const sections = mainContent
    ? Array.from(mainContent.querySelectorAll("section[id]"))
    : [];

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isReducedMotion = () =>
    reducedMotionQuery.matches || document.body.classList.contains("reduce-motion");

  let headerHeight = 70;
  let transitionDistance = 800;
  let intensity = 1.0;
  let isMobileViewport = false;
  let targetProgress = 0;
  let currentProgress = 0;
  let rafId = null;
  let isHeaderScrolled = null;
  let activeSectionId = null;
  let sectionFlowList = [];
  const sectionFlowMap = new Map();

  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

  // Mede offsets das seções no fluxo vertical contínuo sem causar reflows durante o scroll
  const measureLayout = () => {
    const w = window.innerWidth;
    const vh = window.innerHeight;
    headerHeight = header ? header.offsetHeight : (w <= 768 ? 64 : 70);
    isMobileViewport = w < 768;
    const isTablet = w >= 768 && w < 1024;
    intensity = isMobileViewport ? 0.28 : (isTablet ? 0.55 : 1.0);

    sectionFlowList = [];
    sectionFlowMap.clear();

    sections.forEach(sec => {
      const top = sec.id === "inicio"
        ? 0
        : Math.max(0, Math.round(sec.getBoundingClientRect().top + window.scrollY - headerHeight));
      sectionFlowMap.set(sec.id, top);
      sectionFlowList.push({ id: sec.id, top });
    });

    if (heroSection) {
      const heroHeight = heroSection.offsetHeight || vh;
      const tickerHeight = marqueeStrip ? marqueeStrip.offsetHeight : 0;
      transitionDistance = Math.max(320, heroHeight + tickerHeight);
    }
  };

  // Atualiza estado visual do Header apenas quando cruza o limiar (zero escrita redundante)
  const syncHeaderState = (scrollY) => {
    if (!header) return;
    const shouldBeScrolled = scrollY > 40;
    if (shouldBeScrolled !== isHeaderScrolled) {
      isHeaderScrolled = shouldBeScrolled;
      header.classList.toggle("scrolled", shouldBeScrolled);
    }
  };

  // ScrollSpy preciso e compatível com seções position: sticky
  const syncScrollSpy = (scrollY) => {
    if (!sectionFlowList.length || !navLinks.length) return;
    const probe = scrollY + Math.min(220, window.innerHeight * 0.3);
    let currentId = sectionFlowList[0].id;

    for (let i = 0; i < sectionFlowList.length; i++) {
      if (probe >= sectionFlowList[i].top) {
        currentId = sectionFlowList[i].id;
      } else {
        break;
      }
    }

    if (currentId !== activeSectionId) {
      activeSectionId = currentId;
      navLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }
  };

  // Restaura todas as camadas da Hero para posição neutra (acessibilidade / repouso)
  const resetHeroLayers = () => {
    if (heroBg) {
      heroBg.style.setProperty("--hero-bg-y", "0px");
      heroBg.style.setProperty("--hero-bg-scale", "1.04");
    }
    if (heroTextCol) {
      heroTextCol.style.setProperty("--hero-text-y", "0px");
      heroTextCol.style.setProperty("--hero-text-opacity", "1");
    }
    if (heroPortal) {
      heroPortal.style.setProperty("--hero-portal-y", "0px");
      heroPortal.style.setProperty("--hero-portal-scale", "1");
    }
    if (heroEditorialImg) {
      heroEditorialImg.style.setProperty("--hero-img-y", "0px");
      heroEditorialImg.style.setProperty("--hero-img-scale", "1");
    }
  };

  // Aplica o Parallax nas camadas da Hero com velocidades distintas e desaceleração suave
  const applyHeroLayers = (progress) => {
    if (!heroSection) return;
    const eased = 1 - Math.pow(1 - progress, 2.1);

    // CAMADA 1 — FUNDO (deslocamento lento + escala suave para evitar bordas vazias)
    if (heroBg) {
      const bgY = (-24 * eased * intensity).toFixed(2);
      const bgScale = (1.04 + 0.05 * eased * intensity).toFixed(4);
      heroBg.style.setProperty("--hero-bg-y", `${bgY}px`);
      heroBg.style.setProperty("--hero-bg-scale", bgScale);
    }

    // CAMADA 2 — IMAGEM PRINCIPAL EM MOLDURA ORGÂNICA
    if (heroPortal) {
      const portalY = (-26 * eased * intensity).toFixed(2);
      const portalScale = (1 - 0.018 * eased * intensity).toFixed(4);
      heroPortal.style.setProperty("--hero-portal-y", `${portalY}px`);
      heroPortal.style.setProperty("--hero-portal-scale", portalScale);
    }

    if (heroEditorialImg) {
      const imgY = (10 * eased * intensity).toFixed(2);
      const imgScale = (1 + 0.04 * eased * intensity).toFixed(4);
      heroEditorialImg.style.setProperty("--hero-img-y", `${imgY}px`);
      heroEditorialImg.style.setProperty("--hero-img-scale", imgScale);
    }

    // CAMADA 4 — TEXTOS E BOTÕES (deslocamento mínimo, preservando total legibilidade)
    if (heroTextCol) {
      const textY = (-26 * eased * intensity).toFixed(2);
      const lateFade = progress > 0.6 ? (progress - 0.6) / 0.4 : 0;
      const textOpacity = isMobileViewport ? 1 : (1 - 0.10 * lateFade * intensity).toFixed(3);
      heroTextCol.style.setProperty("--hero-text-y", `${textY}px`);
      heroTextCol.style.setProperty("--hero-text-opacity", `${textOpacity}`);
    }
  };

  const stopAnimation = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const tick = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    syncHeaderState(scrollY);
    syncScrollSpy(scrollY);

    if (!heroSection || isReducedMotion()) {
      if (heroSection && isReducedMotion()) resetHeroLayers();
      rafId = null;
      return;
    }

    targetProgress = clamp(scrollY / transitionDistance, 0, 1);
    const diff = targetProgress - currentProgress;

    if (Math.abs(diff) < 0.0006) {
      currentProgress = targetProgress;
      applyHeroLayers(currentProgress);
      rafId = null;
      return;
    }

    currentProgress += diff * 0.22;
    applyHeroLayers(currentProgress);
    rafId = window.requestAnimationFrame(tick);
  };

  const scheduleUpdate = (immediate = false) => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    syncHeaderState(scrollY);
    syncScrollSpy(scrollY);

    if (!heroSection) return;

    if (isReducedMotion()) {
      stopAnimation();
      resetHeroLayers();
      return;
    }

    targetProgress = clamp(scrollY / transitionDistance, 0, 1);

    if (immediate) {
      currentProgress = targetProgress;
      applyHeroLayers(currentProgress);
      return;
    }

    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  // Navegação por âncora exata mesmo através de painéis sticky (sobe e desce com precisão)
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const cleanId = targetId.slice(1);
      const targetEl = document.getElementById(cleanId);
      if (!targetEl) return;

      e.preventDefault();
      measureLayout();
      const targetPos = sectionFlowMap.has(cleanId)
        ? sectionFlowMap.get(cleanId)
        : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerHeight);

      window.scrollTo({
        top: targetPos,
        behavior: "smooth"
      });
    });
  });

  // Pausa a animação do Marquee quando fora da área visível para economizar GPU
  let marqueeObserver = null;
  if (marqueeStrip && "IntersectionObserver" in window) {
    marqueeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        marqueeStrip.classList.toggle("is-paused", !entry.isIntersecting);
      });
    }, { threshold: 0 });
    marqueeObserver.observe(marqueeStrip);
  }

  // Observa redimensionamentos de conteúdo (ex: carregamento de fontes/imagens)
  let resizeObserver = null;
  let resizeTimer = null;
  const handleLayoutChange = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      measureLayout();
      scheduleUpdate(true);
    }, 60);
  };

  if ("ResizeObserver" in window && sections.length) {
    resizeObserver = new ResizeObserver(handleLayoutChange);
    sections.forEach(sec => resizeObserver.observe(sec));
  }

  const handleScroll = () => scheduleUpdate(false);

  const handleReducedMotionChange = () => {
    if (isReducedMotion()) {
      stopAnimation();
      resetHeroLayers();
    } else {
      measureLayout();
      scheduleUpdate(true);
    }
  };

  // Inicialização única
  measureLayout();
  scheduleUpdate(true);

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", handleLayoutChange, { passive: true });
  window.addEventListener("load", handleLayoutChange, { once: true });
  window.addEventListener("rm:reduced-motion-change", handleReducedMotionChange);
  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);
  }

  // Limpeza garantida de listeners, observadores e animações ao descarregar a página
  const cleanup = () => {
    stopAnimation();
    clearTimeout(resizeTimer);
    if (marqueeObserver) marqueeObserver.disconnect();
    if (resizeObserver) resizeObserver.disconnect();
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleLayoutChange);
    window.removeEventListener("rm:reduced-motion-change", handleReducedMotionChange);
    if (reducedMotionQuery.removeEventListener) {
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
    }
  };

  window.addEventListener("pagehide", cleanup, { once: true });
}

/* ==========================================================================
   8. MODAIS COM GERENCIAMENTO DE FOCO ACESSÍVEL
   ========================================================================== */
let lastActiveElement = null;

function initModals() {
  const playModal = document.getElementById("play-modal");
  const playCloseBtn = document.getElementById("play-modal-close");

  if (playCloseBtn && playModal) {
    playCloseBtn.addEventListener("click", () => {
      closeModal(playModal);
    });
  }

  window.addEventListener("click", (e) => {
    if (playModal && e.target === playModal) closeModal(playModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (playModal?.classList.contains("open")) closeModal(playModal);
    }
  });
}

function openModal(modal) {
  if (!modal) return;
  lastActiveElement = document.activeElement;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  const closeBtn = modal.querySelector(".modal-close-btn");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
  if (lastActiveElement) {
    lastActiveElement.focus();
    lastActiveElement = null;
  }
}

window.openModalHelper = openModal;
window.closeModalHelper = closeModal;

/* ==========================================================================
   9. ÁUDIO AMBIENTE SUTIL (WEB AUDIO API)
   ========================================================================== */
function initAudioToggle() {
  const audioBtn = document.getElementById("audio-toggle-btn");
  if (!audioBtn) return;

  let userMuted = false;

  const syncAudioUI = (isPlaying) => {
    if (isPlaying) {
      audioBtn.classList.add("active");
      audioBtn.setAttribute("aria-label", "Silenciar trilha ambiente");
      audioBtn.title = "Silenciar trilha ambiente";
    } else {
      audioBtn.classList.remove("active");
      audioBtn.setAttribute("aria-label", "Tocar trilha atmosférica da Saint Claire");
      audioBtn.title = "Tocar trilha atmosférica";
    }
  };

  // Clique normal no botão alterna o som imediatamente
  audioBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!window.ambientSound) return;
    const isPlaying = window.ambientSound.toggle();
    userMuted = !isPlaying;
    syncAudioUI(isPlaying);
  });

  // Ativa o som automaticamente no primeiro clique do usuário na página
  const autoStartOnInteraction = () => {
    if (userMuted || !window.ambientSound || window.ambientSound.isPlaying) return;
    window.ambientSound.start();
    syncAudioUI(true);
  };
  document.addEventListener("click", autoStartOnInteraction, { once: true });
}

/* ==========================================================================
   10. REDUÇÃO DE MOVIMENTO (PREFERS-REDUCED-MOTION)
   ========================================================================== */
function initReducedMotion() {
  const motionBtn = document.getElementById("motion-toggle-btn");
  const savedPreference = localStorage.getItem("rm_reduced_motion");

  if (savedPreference === "true") {
    document.body.classList.add("reduce-motion");
    if (motionBtn) motionBtn.classList.add("active");
  }

  if (motionBtn) {
    motionBtn.addEventListener("click", () => {
      const isReduced = document.body.classList.toggle("reduce-motion");
      motionBtn.classList.toggle("active", isReduced);
      localStorage.setItem("rm_reduced_motion", isReduced ? "true" : "false");
      window.dispatchEvent(new CustomEvent("rm:reduced-motion-change", { detail: { reduced: isReduced } }));
    });
  }
}

/* ==========================================================================
   11. SUPORTE GLOBAL A FOCO POR TECLADO
   ========================================================================== */
function initKeyboardAccessibility() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      document.body.classList.add("user-is-tabbing");
    }
  });

  document.addEventListener("mousedown", () => {
    document.body.classList.remove("user-is-tabbing");
  });
}

/* ==========================================================================
   12. GERENCIADOR DE MODO CLARO & MODO ESCURO (PROMPT 08)
   ========================================================================== */
function initThemeManager() {
  const themeBtn = document.getElementById("theme-toggle-btn");
  if (!themeBtn) return;

  const getSystemTheme = () => {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const currentTheme = () => {
    return document.documentElement.getAttribute("data-theme") || "light";
  };

  const updateButtonState = (theme) => {
    const isDark = theme === "dark";
    themeBtn.setAttribute(
      "aria-label",
      isDark ? "Alternar para modo claro" : "Alternar para modo escuro"
    );
    themeBtn.title = isDark ? "Alternar para modo claro" : "Alternar para modo escuro";
    themeBtn.classList.toggle("active", isDark);

    // Atualiza theme-color meta tag para mobile status bar
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#160F14" : "#2B1923");
    }
  };

  const applyTheme = (theme, animate = false) => {
    if (animate) {
      document.body.classList.add("theme-transitioning");
    }

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("rm_theme", theme);
    updateButtonState(theme);

    if (animate) {
      setTimeout(() => {
        document.body.classList.remove("theme-transitioning");
      }, 400);
    }
  };

  // Define estado inicial
  const savedTheme = localStorage.getItem("rm_theme");
  const initialTheme = savedTheme || getSystemTheme();
  applyTheme(initialTheme, false);

  // Evento de clique / teclado no botão
  themeBtn.addEventListener("click", () => {
    const newTheme = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(newTheme, true);
  });

  // Escuta alteração do tema no sistema operacional caso o usuário não tenha preferência salva
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      if (!localStorage.getItem("rm_theme")) {
        applyTheme(e.matches ? "dark" : "light", true);
      }
    });
  }
}

/* ==========================================================================
   GRADIENT INTERATIVO NO FUNDO DA HERO SECTION (PROMPT 20)
   Acompanhamento fluido e delicado da movimentação do mouse com interpolação linear (lerp)
   e retorno suave à posição central ao sair da seção.
   ========================================================================== */
function initHeroInteractiveGradient() {
  const heroSection = document.querySelector(".section-hero-ref");
  if (!heroSection) return;

  // Em dispositivos touch ou com preferência de redução de movimento, manter posição estática elegante
  const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.body.classList.contains("reduce-motion");

  if (isTouch || prefersReduced) {
    heroSection.style.setProperty("--mouse-x", "50%");
    heroSection.style.setProperty("--mouse-y", "45%");
    return;
  }

  // Posições alvo e atual para interpolação suave (lerp)
  let targetX = 50;
  let targetY = 45;
  let currentX = 50;
  let currentY = 45;
  let isHovered = false;
  let rafId = null;

  // Interpolação Linear para movimento orgânico
  const lerp = (start, end, factor) => start + (end - start) * factor;

  const updateGradient = () => {
    if (document.body.classList.contains("reduce-motion")) {
      rafId = null;
      return;
    }

    const factor = isHovered ? 0.08 : 0.05;
    currentX = lerp(currentX, targetX, factor);
    currentY = lerp(currentY, targetY, factor);

    const diff = Math.abs(currentX - targetX) + Math.abs(currentY - targetY);
    if (diff <= 0.05) {
      currentX = targetX;
      currentY = targetY;
      heroSection.style.setProperty("--mouse-x", `${currentX.toFixed(2)}%`);
      heroSection.style.setProperty("--mouse-y", `${currentY.toFixed(2)}%`);
      rafId = null;
      return;
    }

    heroSection.style.setProperty("--mouse-x", `${currentX.toFixed(2)}%`);
    heroSection.style.setProperty("--mouse-y", `${currentY.toFixed(2)}%`);
    rafId = requestAnimationFrame(updateGradient);
  };

  const onMouseMove = (e) => {
    if (document.body.classList.contains("reduce-motion")) return;
    const rect = heroSection.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    targetX = Math.max(10, Math.min(90, x));
    targetY = Math.max(10, Math.min(90, y));
    isHovered = true;

    if (!rafId) {
      rafId = requestAnimationFrame(updateGradient);
    }
  };

  const onMouseLeave = () => {
    targetX = 50;
    targetY = 45;
    isHovered = false;

    if (!rafId && !document.body.classList.contains("reduce-motion")) {
      rafId = requestAnimationFrame(updateGradient);
    }
  };

  heroSection.addEventListener("mousemove", onMouseMove, { passive: true });
  heroSection.addEventListener("mouseleave", onMouseLeave, { passive: true });

  window.addEventListener("pagehide", () => {
    if (rafId) cancelAnimationFrame(rafId);
    heroSection.removeEventListener("mousemove", onMouseMove);
    heroSection.removeEventListener("mouseleave", onMouseLeave);
  }, { once: true });
}

/* ==========================================================================
   PARTÍCULAS ATMOSFÉRICAS DA HERO — ACADEMIA SAINT CLAIRE
   Poeira luminosa, brilhos de 4 pontas (✦) e conexões sutis na paleta oficial
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById("hero-particles-canvas");
  const hero = document.getElementById("inicio");
  if (!canvas || !hero) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let rafId = null;
  let mouse = { x: -9999, y: -9999 };

  const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";

  const createParticles = () => {
    const count = width < 768 ? 28 : 58;
    particles = Array.from({ length: count }, (_, idx) => {
      const isStar = idx % 5 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(0.12 + Math.random() * 0.28),
        r: isStar ? 2.6 + Math.random() * 2.8 : 1.1 + Math.random() * 2.1,
        alpha: 0.22 + Math.random() * 0.52,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.012 + Math.random() * 0.022,
        isStar,
        tone: idx % 3
      };
    });
  };

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  };

  const drawFourPointStar = (x, y, size, color, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.16, -size * 0.16, size, 0);
    ctx.quadraticCurveTo(size * 0.16, size * 0.16, 0, size);
    ctx.quadraticCurveTo(-size * 0.16, size * 0.16, -size, 0);
    ctx.quadraticCurveTo(-size * 0.16, -size * 0.16, 0, -size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);
    const dark = isDark();
    const palette = dark
      ? ["#F7F0EF", "#DFABC0", "#C18B9D"]
      : ["#622D45", "#966477", "#B06D85"];
    const lineColor = dark ? "rgba(217, 161, 180, 0.14)" : "rgba(130, 72, 96, 0.12)";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += p.twinkleSpeed;
      p.x += p.vx + Math.sin(p.phase * 0.6) * 0.12;
      p.y += p.vy;

      if (p.y < -12) {
        p.y = height + 12;
        p.x = Math.random() * width;
      }
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

      const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
      const finalAlpha = p.alpha * twinkle;
      const color = palette[p.tone];

      if (p.isStar) {
        drawFourPointStar(p.x, p.y, p.r * 1.45, color, finalAlpha);
      } else {
        ctx.save();
        ctx.globalAlpha = finalAlpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Conexão sutil com o cursor ou partículas próximas
      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const distMouse = Math.hypot(dxm, dym);
      if (distMouse < 130) {
        ctx.save();
        ctx.strokeStyle = lineColor;
        ctx.globalAlpha = (1 - distMouse / 130) * 0.7;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
        ctx.restore();
      }
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rafId = requestAnimationFrame(render);
    }
  };

  resize();
  render();

  window.addEventListener("resize", resize, { passive: true });
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }, { passive: true });
  hero.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  }, { passive: true });
}
