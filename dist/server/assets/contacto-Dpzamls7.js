import { S as reactExports, J as jsxRuntimeExports } from "./worker-entry-CozruLe6.js";
import { e as createLucideIcon, H as Header, a as FaInstagram, F as FaFacebook, c as FaYoutube, b as FaWhatsapp, d as Footer } from "./Footer-B6qxZHWC.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-CpxIYBxF.js";
const __iconNode$6 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$6);
const __iconNode$5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
];
const Clock = createLucideIcon("clock", __iconNode$5);
const __iconNode$4 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$4);
const __iconNode$3 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$3);
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
class EmailJSResponseStatus {
  constructor(_status = 0, _text = "Network Error") {
    this.status = _status;
    this.text = _text;
  }
}
const createWebStorage = () => {
  if (typeof localStorage === "undefined")
    return;
  return {
    get: (key) => Promise.resolve(localStorage.getItem(key)),
    set: (key, value) => Promise.resolve(localStorage.setItem(key, value)),
    remove: (key) => Promise.resolve(localStorage.removeItem(key))
  };
};
const store = {
  origin: "https://api.emailjs.com",
  blockHeadless: false,
  storageProvider: createWebStorage()
};
const buildOptions = (options) => {
  if (!options)
    return {};
  if (typeof options === "string") {
    return {
      publicKey: options
    };
  }
  if (options.toString() === "[object Object]") {
    return options;
  }
  return {};
};
const init = (options, origin = "https://api.emailjs.com") => {
  if (!options)
    return;
  const opts = buildOptions(options);
  store.publicKey = opts.publicKey;
  store.blockHeadless = opts.blockHeadless;
  store.storageProvider = opts.storageProvider;
  store.blockList = opts.blockList;
  store.limitRate = opts.limitRate;
  store.origin = opts.origin || origin;
};
const sendPost = async (url, data, headers = {}) => {
  const response = await fetch(store.origin + url, {
    method: "POST",
    headers,
    body: data
  });
  const message = await response.text();
  const responseStatus = new EmailJSResponseStatus(response.status, message);
  if (response.ok) {
    return responseStatus;
  }
  throw responseStatus;
};
const validateParams = (publicKey, serviceID, templateID) => {
  if (!publicKey || typeof publicKey !== "string") {
    throw "The public key is required. Visit https://dashboard.emailjs.com/admin/account";
  }
  if (!serviceID || typeof serviceID !== "string") {
    throw "The service ID is required. Visit https://dashboard.emailjs.com/admin";
  }
  if (!templateID || typeof templateID !== "string") {
    throw "The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";
  }
};
const validateTemplateParams = (templateParams) => {
  if (templateParams && templateParams.toString() !== "[object Object]") {
    throw "The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/";
  }
};
const isHeadless = (navigator2) => {
  return navigator2.webdriver || !navigator2.languages || navigator2.languages.length === 0;
};
const headlessError = () => {
  return new EmailJSResponseStatus(451, "Unavailable For Headless Browser");
};
const validateBlockListParams = (list, watchVariable) => {
  if (!Array.isArray(list)) {
    throw "The BlockList list has to be an array";
  }
  if (typeof watchVariable !== "string") {
    throw "The BlockList watchVariable has to be a string";
  }
};
const isBlockListDisabled = (options) => {
  return !options.list?.length || !options.watchVariable;
};
const getValue = (data, name) => {
  return data instanceof FormData ? data.get(name) : data[name];
};
const isBlockedValueInParams = (options, params) => {
  if (isBlockListDisabled(options))
    return false;
  validateBlockListParams(options.list, options.watchVariable);
  const value = getValue(params, options.watchVariable);
  if (typeof value !== "string")
    return false;
  return options.list.includes(value);
};
const blockedEmailError = () => {
  return new EmailJSResponseStatus(403, "Forbidden");
};
const validateLimitRateParams = (throttle, id) => {
  if (typeof throttle !== "number" || throttle < 0) {
    throw "The LimitRate throttle has to be a positive number";
  }
  if (id && typeof id !== "string") {
    throw "The LimitRate ID has to be a non-empty string";
  }
};
const getLeftTime = async (id, throttle, storage) => {
  const lastTime = Number(await storage.get(id) || 0);
  return throttle - Date.now() + lastTime;
};
const isLimitRateHit = async (defaultID, options, storage) => {
  if (!options.throttle || !storage) {
    return false;
  }
  validateLimitRateParams(options.throttle, options.id);
  const id = options.id || defaultID;
  const leftTime = await getLeftTime(id, options.throttle, storage);
  if (leftTime > 0) {
    return true;
  }
  await storage.set(id, Date.now().toString());
  return false;
};
const limitRateError = () => {
  return new EmailJSResponseStatus(429, "Too Many Requests");
};
const send = async (serviceID, templateID, templateParams, options) => {
  const opts = buildOptions(options);
  const publicKey = opts.publicKey || store.publicKey;
  const blockHeadless = opts.blockHeadless || store.blockHeadless;
  const storageProvider = opts.storageProvider || store.storageProvider;
  const blockList = { ...store.blockList, ...opts.blockList };
  const limitRate = { ...store.limitRate, ...opts.limitRate };
  if (blockHeadless && isHeadless(navigator)) {
    return Promise.reject(headlessError());
  }
  validateParams(publicKey, serviceID, templateID);
  validateTemplateParams(templateParams);
  if (templateParams && isBlockedValueInParams(blockList, templateParams)) {
    return Promise.reject(blockedEmailError());
  }
  if (await isLimitRateHit(location.pathname, limitRate, storageProvider)) {
    return Promise.reject(limitRateError());
  }
  const params = {
    lib_version: "4.4.1",
    user_id: publicKey,
    service_id: serviceID,
    template_id: templateID,
    template_params: templateParams
  };
  return sendPost("/api/v1.0/email/send", JSON.stringify(params), {
    "Content-type": "application/json"
  });
};
const validateForm = (form) => {
  if (!form || form.nodeName !== "FORM") {
    throw "The 3rd parameter is expected to be the HTML form element or the style selector of the form";
  }
};
const findHTMLForm = (form) => {
  return typeof form === "string" ? document.querySelector(form) : form;
};
const sendForm = async (serviceID, templateID, form, options) => {
  const opts = buildOptions(options);
  const publicKey = opts.publicKey || store.publicKey;
  const blockHeadless = opts.blockHeadless || store.blockHeadless;
  const storageProvider = store.storageProvider || opts.storageProvider;
  const blockList = { ...store.blockList, ...opts.blockList };
  const limitRate = { ...store.limitRate, ...opts.limitRate };
  if (blockHeadless && isHeadless(navigator)) {
    return Promise.reject(headlessError());
  }
  const currentForm = findHTMLForm(form);
  validateParams(publicKey, serviceID, templateID);
  validateForm(currentForm);
  const formData = new FormData(currentForm);
  if (isBlockedValueInParams(blockList, formData)) {
    return Promise.reject(blockedEmailError());
  }
  if (await isLimitRateHit(location.pathname, limitRate, storageProvider)) {
    return Promise.reject(limitRateError());
  }
  formData.append("lib_version", "4.4.1");
  formData.append("service_id", serviceID);
  formData.append("template_id", templateID);
  formData.append("user_id", publicKey);
  return sendPost("/api/v1.0/email/send-form", formData);
};
const emailjs = {
  init,
  send,
  sendForm,
  EmailJSResponseStatus
};
function ContactoPage() {
  const [nombre, setNombre] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [telefono, setTelefono] = reactExports.useState("");
  const [servicio, setServicio] = reactExports.useState("Grabación");
  const [mensaje, setMensaje] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [sent, setSent] = reactExports.useState(false);
  const [errorMessage, setErrorMessage] = reactExports.useState("");
  const submitting = reactExports.useRef(false);
  const whatsappUrl = "https://wa.me/573104400955?text=" + encodeURIComponent("Hola, vengo de la web de Dreamlikee Records y quisiera información para mi proyecto musical.");
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting.current) return;
    if (!nombre.trim() || !mensaje.trim()) {
      setErrorMessage("Escribe tu nombre y cuéntanos sobre tu proyecto.");
      return;
    }
    submitting.current = true;
    setErrorMessage("");
    setLoading(true);
    try {
      await emailjs.send("dreamlikee_service", "template_mmy400s", {
        name: nombre.trim(),
        email: email.trim(),
        phone: telefono.trim(),
        service: servicio,
        message: mensaje.trim()
      }, "Tz5ybhvyP5bDHOLjP");
      setSent(true);
      setNombre("");
      setEmail("");
      setTelefono("");
      setServicio("Grabación");
      setMensaje("");
    } catch {
      setErrorMessage("No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.");
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "pt-28 pb-10 px-5 md:pt-36 md:pb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-primary uppercase tracking-widest mb-3", children: "Contacto · Dreamlikee Records" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "section-heading text-4xl sm:text-5xl md:text-6xl text-foreground", children: [
        "Hablemos de tu ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "proyecto" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg text-zinc-400 max-w-2xl mx-auto", children: "¿Quieres grabar, producir o distribuir tu música? Cuéntanos qué necesitas y conversemos sobre tu próximo lanzamiento." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "pb-28 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-5 items-start gap-6 lg:gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "lg:col-span-2 min-w-0 rounded-2xl border border-white/10 bg-zinc-950 p-6 sm:p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-xl font-semibold text-white", children: "Estamos en contacto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-zinc-400", children: "Desde Santa Marta, acompañamos tu próximo proyecto musical." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 divide-y divide-white/10", children: [{
          icon: MapPin,
          label: "Ubicación",
          value: "Santa Marta, Magdalena, Colombia"
        }, {
          icon: Mail,
          label: "Email",
          value: "gerencia@dreamlikee.com",
          href: "mailto:gerencia@dreamlikee.com"
        }, {
          icon: Phone,
          label: "Teléfono",
          value: "+57 310 440 0955",
          href: "tel:+573104400955"
        }, {
          icon: Clock,
          label: "Horario",
          value: "Lunes a Viernes: 8:00 AM — 12:00 PM  \n  & 2:00 PM - 6:00 PM \n Sábados: 8:00 AM — 12:00 PM"
        }].map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 py-5 first:pt-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-zinc-300 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { size: 20 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400 uppercase tracking-widest", children: c.label }),
            "href" in c && c.href ? /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: c.href, className: "mt-1 block break-words text-sm text-zinc-100 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white", children: c.value }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm leading-relaxed text-zinc-100 whitespace-pre-line", children: c.value })
          ] })
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 border-t border-white/10 pt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400 uppercase tracking-widest mb-4", children: "Redes Sociales" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: [{
            icon: FaInstagram,
            label: "Instagram",
            href: "https://www.instagram.com/dreamlikeerecords_/"
          }, {
            icon: FaFacebook,
            label: "Facebook",
            href: "https://www.facebook.com/dreamlikeerecords"
          }, {
            icon: FaYoutube,
            label: "YouTube",
            href: "https://www.youtube.com/@DreamlikeeRecords"
          }, {
            icon: FaWhatsapp,
            label: "WhatsApp",
            href: "https://wa.me/573104400955?text=Hola,%20buen%20día.%20Me%20comunico%20desde%20la%20página%20web%20de%20Dreamlikee%20Records%20porque%20estoy%20interesado%20en%20recibir%20información%20sobre%20sus%20servicios%20y%20proyectos%20musicales.%20Quedo%20atento%20a%20su%20respuesta.%20Muchas%20gracias."
          }].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { "aria-label": s.label, href: s.href, target: "_blank", rel: "noopener noreferrer", className: "w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-zinc-200 hover:text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 18 }) }, i)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3 min-w-0 rounded-2xl border border-white/10 bg-zinc-950 p-6 sm:p-8 lg:p-10", children: sent ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "status", className: "flex flex-col items-center justify-center h-full py-16 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 28, className: "text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-heading text-2xl font-bold text-foreground mb-2", children: "¡Mensaje enviado!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-zinc-400", children: "Te responderemos lo antes posible." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSent(false), className: "mt-6 rounded-xl border border-white/20 px-5 py-3 text-sm text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white", children: "Enviar otro mensaje" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, "aria-busy": loading, className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-heading text-2xl font-semibold text-white", children: "Cuéntanos tu idea" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-zinc-400", children: "Dinos en qué estás trabajando y cómo podemos ayudarte." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nombre", className: "block text-sm text-zinc-300 mb-2", children: "Nombre" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "nombre", name: "nombre", autoComplete: "name", required: true, type: "text", value: nombre, onChange: (e) => setNombre(e.target.value), className: "w-full rounded-xl bg-zinc-900/70 border border-zinc-700 px-4 py-3 text-base text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-white/50", placeholder: "Tu nombre" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "email", className: "block text-sm text-zinc-300 mb-2", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "email", name: "email", autoComplete: "email", required: true, type: "email", value: email, onChange: (e) => setEmail(e.target.value), className: "w-full rounded-xl bg-zinc-900/70 border border-zinc-700 px-4 py-3 text-base text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-white/50", placeholder: "tu@email.com" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "telefono", className: "block text-sm text-zinc-300 mb-2", children: "Teléfono (opcional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "telefono", name: "telefono", autoComplete: "tel", type: "tel", value: telefono, onChange: (e) => setTelefono(e.target.value), className: "w-full rounded-xl bg-zinc-900/70 border border-zinc-700 px-4 py-3 text-base text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-white/50", placeholder: "Tu número de WhatsApp" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "servicio", className: "block text-sm text-zinc-300 mb-2", children: "Servicio de interés" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { id: "servicio", name: "servicio", value: servicio, onChange: (e) => setServicio(e.target.value), className: "w-full rounded-xl bg-zinc-900/70 border border-zinc-700 px-4 py-3 text-base text-zinc-100 focus:outline-none focus:ring-2 focus:ring-white/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Grabación" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Mezcla & Mastering" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Producción Musical" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Distribución Digital" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Sello Discográfico" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Videoclip" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Otro" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "mensaje", className: "block text-sm text-zinc-300 mb-2", children: "Mensaje" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { id: "mensaje", name: "mensaje", required: true, rows: 4, value: mensaje, onChange: (e) => setMensaje(e.target.value), className: "w-full rounded-xl bg-zinc-900/70 border border-zinc-700 px-4 py-3 text-base text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-white/50 resize-y min-h-[140px]", placeholder: "¿Qué quieres crear? Cuéntanos sobre tu música, el servicio que buscas y las fechas que tienes en mente." })
        ] }),
        errorMessage && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", className: "rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200", children: errorMessage }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: loading, className: "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 hover:shadow-[0_0_18px_rgba(255,255,255,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait disabled:opacity-60", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 18, className: "animate-spin" }),
          " Enviando..."
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "Enviar mensaje ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-zinc-400", children: [
          "¿Prefieres WhatsApp?",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: whatsappUrl, target: "_blank", rel: "noopener noreferrer", className: "inline-flex min-h-11 items-center text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white", children: [
            "Escríbenos ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", className: "ml-1", children: "↗" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: " (abre en una nueva pestaña)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs leading-relaxed text-zinc-400", children: "Usaremos estos datos para responder a tu solicitud." })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  ContactoPage as component
};
