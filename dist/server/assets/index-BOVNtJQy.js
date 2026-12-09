import { S as reactExports, J as jsxRuntimeExports } from "./worker-entry-CozruLe6.js";
import { L as Link } from "./router-CpxIYBxF.js";
import { e as createLucideIcon, H as Header, M as Music, d as Footer } from "./Footer-B6qxZHWC.js";
import { h as heroImg, D as Disc3, b as boothImg, m as mixingImg } from "./mixing-session-C7WLCu2h.js";
import { A as ArrowRight, U as Users, R as Radio, H as Headphones } from "./users-DAo8L3Fq.js";
import { P as Pause, a as Play } from "./play-BP_4KYvc.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$1);
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const joel = "/assets/joel-YfrR1pHp.jpeg";
const oscar = "/assets/oscar-BQ9KGC4V.jpeg";
const romix = "/assets/romix-CFKDxeCw.jpeg";
function Index() {
  const audioRef = reactExports.useRef(null);
  const [isPlaying, setIsPlaying] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("audio", { ref: audioRef, onPlay: () => setIsPlaying(true), onPause: () => setIsPlaying(false), onEnded: () => setIsPlaying(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx("source", { src: "/music/layno.mp3", type: "audio/mpeg" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex items-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animated-bg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animated-bg-grid" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroImg, alt: "Estudio Dreamlikee Records", width: 1920, height: 1080, className: "absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity animate-float-slow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animated-bg-noise" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "scan-line" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-20 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl animate-fade-in-up", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-xs font-medium text-foreground/80 mb-8 backdrop-blur", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Disc3, { size: 14, className: "vinyl-spin" }),
          " Sello discográfico · Santa Marta, Colombia"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block mega-title animate-reveal-clip", children: "DREAMLIKEE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block mega-title-outline animate-reveal-clip", style: {
            animationDelay: "0.2s",
            filter: "drop-shadow(0 0 12px rgba(255, 255, 255, 1)) drop-shadow(0 0 25px rgba(255, 255, 255, 0.8)) drop-shadow(0 0 45px rgba(255, 255, 255, 0.4))"
          }, children: [
            "RECORDS",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "caret" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -inset-x-4 -inset-y-2 -z-10 blur-3xl opacity-30 bg-gradient-to-r from-white/10 via-white/5 to-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-64 w-64 rounded-full border border-white/20", style: {
          animation: "dreamlikeeSpin 8s linear infinite",
          background: "repeating-radial-gradient(circle, #111 0px, #111 3px, #333 4px, #111 5px)",
          boxShadow: "0 0 35px rgba(255,255,255,0.12)"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full", style: {
            background: "conic-gradient(transparent, rgba(255,255,255,0.25), transparent, rgba(255,255,255,0.15), transparent)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-[28%] overflow-hidden rounded-full border border-white/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/portada.jpg", alt: "", className: "h-full w-full object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-black" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
              @keyframes dreamlikeeSpin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }

              @media (prefers-reduced-motion: reduce) {
                [style*="dreamlikeeSpin"] {
                  animation: none !important;
                }
              }
            ` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "El epicentro del nuevo sonido latino." }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "Conectamos el talento de compositores, productores y artistas bajo un modelo de desarrollo integral, distribución global y promoción de alto impacto. ¿Buscas el socio perfecto para tu próximo lanzamiento, catálogo o proyecto? Creemos el futuro juntos."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex items-end h-8", children: [0, 0.15, 0.3, 0.1, 0.4, 0.25, 0.05, 0.35, 0.2, 0.45, 0.1, 0.3].map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "equalizer-bar", style: {
          animationDelay: `${d}s`
        } }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contacto", className: "btn-glow", children: [
            "Firma con nosotros ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
            if (audioRef.current) {
              if (audioRef.current.paused) {
                audioRef.current.play();
              } else {
                audioRef.current.pause();
              }
            }
          }, className: `btn-outline-glow inline-flex items-center gap-2 transition-all duration-300 ${isPlaying ? "border-primary/80 text-white bg-primary/10 shadow-[0_0_20px_rgba(255,255,255,0.2)]" : ""}`, children: [
            isPlaying ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { size: 18, className: "text-primary animate-pulse" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 18 }),
            isPlaying ? "Reproduciendo: Intro" : "Ultimo Lanzamiento"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 border-y border-white/5 bg-black/40 backdrop-blur py-4 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "marquee-track text-2xl md:text-3xl font-heading font-bold tracking-tight", children: Array.from({
        length: 2
      }).map((_, k) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-8 pr-8", children: ["NEW MUSIC", "★", "DISTRIBUCIÓN GLOBAL", "★", "DOLBY ATMOS", "★", "ARTIST DEVELOPMENT", "★", "SYNC & LICENSING", "★", "SANTA MARTA · CO", "★"].map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: i % 2 === 0 ? "text-foreground/80" : "text-foreground/30", children: t }, i)) }, k)) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative z-10 -mt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-5xl px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card grid grid-cols-2 md:grid-cols-4 gap-6 p-8", children: [{
      value: "200+",
      label: "Lanzamientos"
    }, {
      value: "40+",
      label: "Artistas firmados"
    }, {
      value: "6M+",
      label: "Streams globales"
    }, {
      value: "2+",
      label: "Años de experiencia"
    }].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-heading font-bold text-gradient", children: s.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: s.label })
    ] }, i)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-28 px-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animated-bg opacity-60", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animated-bg-grid" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-primary uppercase tracking-widest mb-3", children: "Servicios del sello" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "section-heading text-4xl md:text-5xl text-foreground", children: [
            "Desarrollo artístico",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "360°" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [{
          icon: Users,
          title: "Firma de artistas",
          desc: "Contratos justos y transparentes. Desarrollamos tu carrera con un plan a 3 años: identidad, catálogo y fanbase."
        }, {
          icon: Radio,
          title: "Distribución global",
          desc: "Tu música en Spotify, Apple Music, YouTube, Tidal y +150 plataformas con royalties claros y reportes mensuales."
        }, {
          icon: TrendingUp,
          title: "Marketing & PR",
          desc: "Pitching editorial, playlists, prensa especializada y campañas de paid media para hacer crecer tu audiencia."
        }, {
          icon: Music,
          title: "Producción musical",
          desc: "Beatmakers y productores residentes en reggaetón, pop urbano, afrobeat, vallenato y más."
        }, {
          icon: Headphones,
          title: "Mezcla & mastering",
          desc: "Ingenieros certificados Dolby Atmos llevando tu sonido al estándar internacional."
        }, {
          icon: Globe,
          title: "Sync & licencias",
          desc: "Colocamos tu catálogo en cine, series, publicidad y videojuegos a través de nuestra red global."
        }].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-8 group cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary/20 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 24 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-lg font-semibold text-foreground mb-2", children: s.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: s.desc })
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/servicios", className: "btn-outline-glow text-sm", children: [
          "Ver todos los servicios ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
        ] }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-28 px-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-card/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-pan opacity-10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-primary uppercase tracking-widest mb-3", children: "El estudio del sello" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "section-heading text-4xl md:text-5xl text-foreground mb-6", children: [
            "Donde nacen",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "los hits" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8", children: "Un santuario para crear sin límites. Ponemos a disposición de nuestros artistas firmados un estudio insignia equipado con consolas analógicas, monitoreo de precisión y un equipo creativo residente. Todo lo que necesitas para transformar tu visión artística en un hit listo para plataformas." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: ["Consola SSL profesional", "Micrófonos Neumann & AKG", "Monitores Genelec 8351", "Pro Tools HDX & Logic Pro", "Cabinas con aislamiento clase A"].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: item })
          ] }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/estudio", className: "btn-glow mt-10 inline-flex text-sm", children: [
            "Conoce el estudio ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: boothImg, alt: "Cabina de grabación", width: 800, height: 600, loading: "lazy", className: "rounded-2xl object-cover w-full h-64 col-span-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: mixingImg, alt: "Sesión de mezcla", width: 800, height: 600, loading: "lazy", className: "rounded-2xl object-cover w-full h-48" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center h-48 animate-pulse-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Disc3, { size: 48, className: "text-primary vinyl-spin" }) })
        ] })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-28 px-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animated-bg opacity-70" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-primary uppercase tracking-widest mb-3", children: "Roster oficial" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "section-heading text-4xl md:text-5xl text-foreground", children: [
            "Artistas ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "del sello" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center", children: [{
          img: joel,
          name: "Joel Brown",
          genre: "Afrobeats",
          streams: "600k streams"
        }, {
          img: romix,
          name: "Romix",
          genre: "Salsa",
          streams: "1.5M streams"
        }, {
          img: oscar,
          name: "Oscar Molina",
          genre: "Popular",
          streams: "350k streams"
        }].map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card overflow-hidden group w-full max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: a.img, alt: a.name, width: 600, height: 600, loading: "lazy", className: "w-full h-72 object-contain object-center group-hover:scale-105 transition-transform duration-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-background/70 backdrop-blur px-3 py-1 text-[10px] font-medium text-primary border border-primary/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 10 }),
              " ",
              a.streams
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-lg font-semibold text-foreground", children: a.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: a.genre })
          ] })
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/artistas", className: "btn-outline-glow text-sm", children: [
          "Ver todos los artistas ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
        ] }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-28 px-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-pan opacity-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-4xl text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-16 relative overflow-hidden backdrop-blur-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "section-heading text-4xl md:text-5xl text-foreground mb-4", children: [
          "¿Listo para ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "firmar" }),
          " con nosotros?"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-10 max-w-lg mx-auto", children: "Envíanos tu demo y conversemos. Buscamos a los próximos artistas que definirán el sonido latino de la nueva era." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contacto", className: "btn-glow", children: [
            "Enviar demo ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://wa.me/573104400955", target: "_blank", rel: "noopener noreferrer", className: "btn-outline-glow", children: "WhatsApp directo" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  Index as component
};
