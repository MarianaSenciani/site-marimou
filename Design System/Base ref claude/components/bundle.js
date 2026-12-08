/* @ds-bundle: {"format":4,"namespace":"MariMou","components":[{"name":"Button"},{"name":"IconButton"},{"name":"Input"},{"name":"Textarea"},{"name":"Select"},{"name":"Checkbox"},{"name":"Radio"},{"name":"Switch"},{"name":"Badge"},{"name":"FilterPill"},{"name":"Tabs"},{"name":"Card"},{"name":"SpecBar"},{"name":"StepStack"},{"name":"Stepper"},{"name":"CaseCard"},{"name":"PhoneMockup"},{"name":"BrowserMockup"},{"name":"SiteHeader"},{"name":"SiteFooter"},{"name":"AskMariModal"},{"name":"Avatar"}] */
/* Mari Mou component bundle. Classic script: reads window.React / window.ReactDOM,
   assigns window.MariMou. No JSX, no imports, no network. Styling lives in
   bundle.css; this file only wires props to classes. */
(function () {
  "use strict";
  var React = window.React;
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) {
      var a = arguments[i];
      if (a) out.push(a);
    }
    return out.join(" ");
  }
  function rid(p) { return (p || "mm") + "-" + Math.random().toString(36).slice(2, 8); }

  /* ---- icons: simple line glyphs, stroke = currentColor ---- */
  function svg(children, extra) {
    var props = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
      "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round",
      "aria-hidden": "true" };
    if (extra) for (var k in extra) props[k] = extra[k];
    return h("svg", props, children);
  }
  var icons = {
    arrow: function () { return svg([h("line",{key:1,x1:5,y1:12,x2:19,y2:12}),h("polyline",{key:2,points:"12 5 19 12 12 19"})]); },
    arrowUR: function () { return svg([h("line",{key:1,x1:7,y1:17,x2:17,y2:7}),h("polyline",{key:2,points:"7 7 17 7 17 17"})]); },
    arrowRight: function () { return svg([h("line",{key:1,x1:5,y1:12,x2:19,y2:12}),h("polyline",{key:2,points:"12 5 19 12 12 19"})], { width: 12, height: 12 }); },
    download: function () { return svg([h("path",{key:1,d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),h("polyline",{key:2,points:"7 10 12 15 17 10"}),h("line",{key:3,x1:12,y1:15,x2:12,y2:3})]); },
    check: function () { return svg([h("polyline",{key:1,points:"20 6 9 17 4 12"})]); },
    plus: function () { return svg([h("line",{key:1,x1:12,y1:5,x2:12,y2:19}),h("line",{key:2,x1:5,y1:12,x2:19,y2:12})]); },
    chevron: function () { return svg([h("polyline",{key:1,points:"6 9 12 15 18 9"})]); },
    search: function () { return svg([h("circle",{key:1,cx:11,cy:11,r:8}),h("line",{key:2,x1:21,y1:21,x2:16.65,y2:16.65})]); },
    close: function () { return svg([h("line",{key:1,x1:18,y1:6,x2:6,y2:18}),h("line",{key:2,x1:6,y1:6,x2:18,y2:18})]); },
    menu: function () { return svg([h("line",{key:1,x1:3,y1:6,x2:21,y2:6}),h("line",{key:2,x1:3,y1:12,x2:21,y2:12}),h("line",{key:3,x1:3,y1:18,x2:21,y2:18})]); },
    send: function () { return h("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true"},h("path",{d:"M3.4 20.4 21 12 3.4 3.6 3 10l12 2-12 2z"})); },
    expand: function () { return svg([h("polyline",{key:1,points:"15 3 21 3 21 9"}),h("polyline",{key:2,points:"9 21 3 21 3 15"}),h("line",{key:3,x1:21,y1:3,x2:14,y2:10}),h("line",{key:4,x1:3,y1:21,x2:10,y2:14})]); },
    minimize: function () { return svg([h("polyline",{key:1,points:"4 14 10 14 10 20"}),h("polyline",{key:2,points:"20 10 14 10 14 4"}),h("line",{key:3,x1:14,y1:10,x2:21,y2:3}),h("line",{key:4,x1:3,y1:21,x2:10,y2:14})]); },
    bell: function () { return svg([h("path",{key:1,d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),h("path",{key:2,d:"M13.73 21a2 2 0 0 1-3.46 0"})], { width: 10, height: 10 }); },
    wifi: function () { return svg([h("path",{key:1,d:"M5 12.55a11 11 0 0 1 14 0"}),h("path",{key:2,d:"M8.5 16.1a6 6 0 0 1 7 0"}),h("line",{key:3,x1:12,y1:20,x2:12,y2:20})], { width: 10, height: 10 }); },
    signal: function () { return h("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",width:10,height:10},h("path",{d:"M2 20h3v-6H2zm5 0h3V10H7zm5 0h3V6h-3zm5 0h3V3h-3z"})); },
    battery: function () { return svg([h("rect",{key:1,x:1,y:7,width:18,height:10,rx:2}),h("line",{key:2,x1:23,y1:11,x2:23,y2:13}),h("rect",{key:3,x:3,y:9,width:12,height:6,rx:1,fill:"currentColor",stroke:"none"})], { width: 11, height: 11 }); },
    spark: function () { return h("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true"},h("path",{d:"M12 2l1.8 6.6L20 10l-6.2 1.4L12 18l-1.8-6.6L4 10l6.2-1.4z"})); }
  };

  /* ===================== Button ===================== */
  function Button(props) {
    props = props || {};
    var variant = props.variant || "primary";
    var size = props.size || "md";
    var rest = {};
    for (var k in props) if (["variant","size","iconLeft","iconRight","loading","full","children","className"].indexOf(k) < 0) rest[k] = props[k];
    var cls = cx("mm-btn", "mm-btn--" + variant, "mm-btn--" + size,
      props.full && "mm-btn--full", props.loading && "is-loading", props.className);
    rest.className = cls;
    if (props.loading) rest["aria-busy"] = "true";
    if (props.disabled || props.loading) rest.disabled = true;
    return h("button", rest,
      props.loading ? h("span", { key: "s", className: "mm-spinner" }) : null,
      props.iconLeft ? h("span", { key: "l", className: "mm-btn__icon" }, props.iconLeft) : null,
      h("span", { key: "t", className: "mm-btn__label" }, props.children),
      props.iconRight ? h("span", { key: "r", className: "mm-btn__icon" }, props.iconRight) : null
    );
  }

  /* ===================== IconButton ===================== */
  function IconButton(props) {
    props = props || {};
    var size = props.size || "md";
    var rest = {};
    for (var k in props) if (["size","icon","label","className","children"].indexOf(k) < 0) rest[k] = props[k];
    rest.className = cx("mm-iconbtn", "mm-iconbtn--" + size, props.className);
    rest["aria-label"] = props.label || "botão";
    return h("button", rest, props.icon || props.children);
  }

  /* ===================== Field helpers ===================== */
  function fieldWrap(props, control) {
    var invalid = props.invalid || props.error;
    return h("div", { className: cx("mm-field", "mm-field--" + (props.size || "md"), invalid && "is-invalid") },
      props.label ? h("label", { key: "l", className: "mm-field__label", htmlFor: control.props.id }, props.label) : null,
      control,
      props.error ? h("span", { key: "e", className: "mm-field__error" }, props.error)
        : (props.hint ? h("span", { key: "h", className: "mm-field__hint" }, props.hint) : null)
    );
  }
  function nativeProps(props, drop) {
    var rest = {};
    for (var k in props) if (drop.indexOf(k) < 0) rest[k] = props[k];
    return rest;
  }
  var FIELD_DROP = ["label","hint","error","invalid","size","className","children"];

  /* ===================== Input ===================== */
  function Input(props) {
    props = props || {};
    var id = props.id || rid("in");
    var rest = nativeProps(props, FIELD_DROP);
    rest.id = id; rest.className = cx("mm-input", props.className);
    if (props.invalid || props.error) rest["aria-invalid"] = "true";
    return fieldWrap(props, h("input", rest));
  }

  /* ===================== Textarea ===================== */
  function Textarea(props) {
    props = props || {};
    var id = props.id || rid("ta");
    var rest = nativeProps(props, FIELD_DROP);
    rest.id = id; rest.className = cx("mm-textarea", props.className);
    if (props.invalid || props.error) rest["aria-invalid"] = "true";
    return fieldWrap(props, h("textarea", rest));
  }

  /* ===================== Select ===================== */
  function Select(props) {
    props = props || {};
    var id = props.id || rid("se");
    var rest = nativeProps(props, FIELD_DROP.concat(["options"]));
    rest.id = id; rest.className = "mm-select";
    if (props.invalid || props.error) rest["aria-invalid"] = "true";
    var opts = (props.options || []).map(function (o, i) {
      var val = typeof o === "string" ? o : o.value;
      var lab = typeof o === "string" ? o : o.label;
      return h("option", { key: i, value: val }, lab);
    });
    var control = h("div", { className: "mm-select-wrap", id: id },
      h("select", rest, opts),
      h("span", { className: "mm-select-wrap__chev" }, icons.chevron())
    );
    var invalid = props.invalid || props.error;
    return h("div", { className: cx("mm-field", "mm-field--" + (props.size || "md"), invalid && "is-invalid") },
      props.label ? h("label", { key: "l", className: "mm-field__label", htmlFor: id }, props.label) : null,
      control,
      props.error ? h("span", { key: "e", className: "mm-field__error" }, props.error)
        : (props.hint ? h("span", { key: "h", className: "mm-field__hint" }, props.hint) : null)
    );
  }

  /* ===================== Checkbox ===================== */
  function Checkbox(props) {
    props = props || {};
    var rest = nativeProps(props, ["label","className","children"]);
    rest.type = "checkbox";
    return h("label", { className: cx("mm-check", props.disabled && "is-disabled", props.className) },
      h("input", rest),
      h("span", { className: "mm-check__box" }, icons.check()),
      props.label ? h("span", null, props.label) : null
    );
  }

  /* ===================== Radio ===================== */
  function Radio(props) {
    props = props || {};
    var rest = nativeProps(props, ["label","className","children"]);
    rest.type = "radio";
    return h("label", { className: cx("mm-radio", props.disabled && "is-disabled", props.className) },
      h("input", rest),
      h("span", { className: "mm-radio__dot" }),
      props.label ? h("span", null, props.label) : null
    );
  }

  /* ===================== Switch ===================== */
  function Switch(props) {
    props = props || {};
    var checked = !!props.checked;
    var rest = nativeProps(props, ["label","checked","className","children","onChange"]);
    rest.type = "button"; rest.role = "switch";
    rest["aria-checked"] = checked ? "true" : "false";
    rest.className = cx("mm-switch", props.className);
    if (props.onChange) rest.onClick = function () { props.onChange(!checked); };
    return h("button", rest,
      h("span", { className: "mm-switch__track" }, h("span", { className: "mm-switch__knob" })),
      props.label ? h("span", null, props.label) : null
    );
  }

  /* ===================== Badge ===================== */
  function Badge(props) {
    props = props || {};
    var variant = props.variant || "solid";
    return h("span", { className: cx("mm-badge", "mm-badge--" + variant, props.className) },
      props.icon ? h("span", { className: "mm-btn__icon" }, props.icon) : null,
      props.children);
  }

  /* ===================== FilterPill ===================== */
  function FilterPill(props) {
    props = props || {};
    var rest = nativeProps(props, ["selected","className","children","onChange"]);
    rest["aria-pressed"] = props.selected ? "true" : "false";
    rest.className = cx("mm-filter", props.className);
    if (props.onChange) rest.onClick = function () { props.onChange(!props.selected); };
    return h("button", rest, props.children);
  }

  /* ===================== Tabs ===================== */
  function Tabs(props) {
    props = props || {};
    var items = props.items || [];
    var value = props.value != null ? props.value : (items[0] && (items[0].value != null ? items[0].value : items[0]));
    return h("div", { className: cx("mm-tabs", props.className), role: "tablist" },
      items.map(function (it, i) {
        var val = typeof it === "string" ? it : it.value;
        var lab = typeof it === "string" ? it : it.label;
        var sel = val === value;
        return h("button", {
          key: i, role: "tab", "aria-selected": sel ? "true" : "false",
          className: "mm-tab",
          onClick: props.onChange ? function () { props.onChange(val); } : undefined
        }, lab);
      })
    );
  }

  /* ===================== Card ===================== */
  function Card(props) {
    props = props || {};
    return h("div", { className: cx("mm-card", props.strip && "mm-card--strip", props.className) },
      props.eyebrow ? h("p", { className: "mm-card__eyebrow" }, props.eyebrow) : null,
      props.title ? h("h3", { className: cx("mm-card__title", props.titleTone === "accent" && "mm-card__title--accent") }, props.title) : null,
      props.children ? h("div", { className: "mm-card__body" }, props.children) : null,
      props.footer ? h("div", { className: "mm-card__foot" }, props.footer) : null
    );
  }

  /* ===================== SpecBar ===================== */
  function SpecBar(props) {
    props = props || {};
    var items = props.items || [];
    return h("div", { className: cx("mm-specbar", props.className) },
      items.map(function (it, i) {
        return h("div", { key: i, className: "mm-specbar__item" },
          h("span", { key: "l", className: "mm-specbar__label" }, it.label),
          h("span", { key: "v", className: "mm-specbar__value" }, it.value)
        );
      })
    );
  }

  /* ===================== StepStack ===================== */
  function StepStack(props) {
    props = props || {};
    var items = props.items || [];
    var kids = [];
    items.forEach(function (it, i) {
      var label = typeof it === "string" ? it : it.label;
      var active = typeof it === "object" && it.active;
      if (i > 0 && props.connectors !== false) {
        kids.push(h("span", { key: "a" + i, className: "mm-steps__arrow" }, icons.chevron()));
      }
      kids.push(h("div", { key: "i" + i, className: cx("mm-steps__item", active && "mm-steps__item--active") }, label));
    });
    return h("div", { className: cx("mm-steps", props.className) },
      props.title ? h("h3", { className: cx("mm-steps__title", props.titleTone === "accent" && "mm-steps__title--accent") }, props.title) : null,
      h("div", { className: "mm-steps__list" }, kids)
    );
  }

  /* ===================== Stepper =====================
     Linha do tempo horizontal do case (Roadmap: Mês 01/02/03). Pontos lima,
     linha de progresso preenchida, título, descrição e chips de etapa.
     Fonte: src/portfolio/SicrediCase.tsx (Roadmap). */
  function Stepper(props) {
    props = props || {};
    var steps = props.steps || [];
    var active = props.active != null ? props.active : 0;
    var pct = steps.length > 1 ? active / (steps.length - 1) : 0;
    return h("div", { className: cx("mm-stepper", props.className) },
      h("div", { className: "mm-stepper__line", "aria-hidden": "true" }, h("div", { style: { transform: "scaleX(" + pct + ")" } })),
      h("div", { className: "mm-stepper__row" },
        steps.map(function (s, i) {
          var state = i < active ? "is-complete" : (i === active ? "is-active" : "");
          return h("article", { key: i, className: cx("mm-stepper__step", state) },
            h("button", { type: "button", "aria-pressed": i === active ? "true" : "false",
              onClick: props.onSelect ? function () { props.onSelect(i); } : undefined },
              h("span", { className: "mm-stepper__dot" }),
              h("span", null, s.eyebrow || ("Mês 0" + (i + 1)))),
            s.title ? h("h3", null, s.title) : null,
            s.description ? h("p", null, s.description) : null,
            s.items ? h("ol", null, s.items.map(function (it, j) {
              return h("li", { key: j }, h("span", null, it), j < s.items.length - 1 ? icons.arrowRight() : null);
            })) : null
          );
        })
      )
    );
  }

  /* ===================== CaseCard =====================
     Card de projeto da home: arte com os mockups atrás, eyebrow + índice,
     título, métrica em destaque e "Conhecer o projeto".
     Fonte: src/portfolio/HomeSections.tsx (CaseCard). */
  function CaseCard(props) {
    props = props || {};
    var art = { className: "mm-case__art" };
    if (props.artBg) art.style = { background: props.artBg, color: props.artInk || undefined };
    return h("a", { className: cx("mm-case", props.className), href: props.href || "#" },
      h("div", art,
        props.media,
        h("span", { className: "mm-case__star", "aria-hidden": "true" }, "✳")
      ),
      h("div", { className: "mm-case__copy" },
        h("div", { className: "mm-case__meta" },
          h("p", { className: "mm-case__focus" }, props.focus),
          props.index ? h("span", { "aria-hidden": "true" }, props.index) : null),
        h("h3", { className: "mm-case__title" }, props.title),
        (props.metric || props.metricLabel) ? h("div", { className: "mm-case__outcome" },
          h("strong", null, props.metric),
          h("span", null, props.metricLabel)) : null,
        h("span", { className: "mm-case__cta" }, props.cta || "Conhecer o projeto", icons.arrowUR())
      )
    );
  }

  /* ===================== PhoneMockup =====================
     Shell Android único (status bar: hora, sino, sinal, wifi, bateria, furo
     central). Raio e moldura do token. Fonte: android-device.css + AndroidStatus.tsx. */
  function AndroidStatus() {
    return h("div", { className: "mm-phone__status", "aria-hidden": "true" },
      h("span", null, "9:41", icons.bell()),
      h("i", null),
      h("span", null, icons.signal(), icons.wifi(), icons.battery())
    );
  }
  function PhoneMockup(props) {
    props = props || {};
    return h("div", { className: cx("mm-phone", props.className) },
      AndroidStatus(),
      h("div", { className: "mm-phone__screen" },
        props.src ? h("img", { src: props.src, alt: props.alt || "" }) : props.children),
      h("span", { className: "mm-phone__home", "aria-hidden": "true" })
    );
  }

  /* ===================== BrowserMockup =====================
     Janela Mac/Safari escura, conteúdo 16:9. Fonte: SicrediCase.tsx (BrowserFrame). */
  function BrowserMockup(props) {
    props = props || {};
    return h("div", { className: cx("mm-browser", props.className) },
      h("div", { className: "mm-browser__bar", "aria-hidden": "true" },
        h("span", { className: "mm-browser__lights" }, h("i", { key: 1 }), h("i", { key: 2 }), h("i", { key: 3 })),
        h("span", { className: "mm-browser__nav" }, "‹　›"),
        h("span", { className: "mm-browser__address" }, props.label || "Sicredi · landing page"),
        h("span", { className: "mm-browser__actions" }, "↗　＋")
      ),
      h("div", { className: "mm-browser__screen" },
        props.src ? h("img", { src: props.src, alt: props.alt || "" }) : props.children)
    );
  }

  /* ===================== brand wordmark (interno) ===================== */
  function wordmark(href) {
    return h("a", { className: "mm-wordmark", href: href || "#", "aria-label": "Mari Mou" },
      "mari", h("span", null, "mou"), h("i", null, "✳"));
  }

  /* ===================== SiteHeader =====================
     Dois estados: flutuante no topo (transparente, largura total) e fixado
     (cápsula destacada 12px, surface + blur + sombra, cantos arredondados).
     compact = versão mobile (gatilho + painel). Fonte: HeaderMenu.tsx. */
  function SiteHeader(props) {
    props = props || {};
    var items = props.items || [
      { label: "Projetos", href: "#" }, { label: "Sobre mim", href: "#" }, { label: "Contato", href: "#" }
    ];
    var cls = cx("mm-header", props.pinned && "is-pinned", props.compact && "mm-header--compact", props.className);
    var cta = props.cta || h(Button, { size: "sm", iconRight: icons.download() }, "Baixar currículo");
    if (props.compact) {
      return h("header", { className: cls },
        wordmark(props.homeHref),
        h("button", { className: "mm-header__burger", "aria-label": "Menu", "aria-expanded": props.open ? "true" : "false",
          onClick: props.onToggle }, props.open ? icons.close() : icons.menu()),
        props.open ? h("div", { className: "mm-header__panel" },
          h("nav", { className: "mm-header__panel-nav" },
            items.map(function (it, i) {
              return h("a", { key: i, href: it.href, className: "mm-header__panel-link" }, it.label, icons.arrowUR());
            })),
          h("div", { className: "mm-header__panel-actions" }, cta)
        ) : null
      );
    }
    return h("header", { className: cls },
      wordmark(props.homeHref),
      h("nav", { className: "mm-header__nav", "aria-label": "Navegação principal" },
        items.map(function (it, i) {
          return h("a", { key: i, href: it.href, "aria-current": it.current ? "page" : undefined }, it.label);
        })),
      h("div", { className: "mm-header__actions" }, cta)
    );
  }

  /* ===================== SiteFooter =====================
     Marca + chamada, colunas de links, rodapé de copyright. Fonte: SiteChrome.tsx. */
  function SiteFooter(props) {
    props = props || {};
    var columns = props.columns || [
      { title: "Explorar", links: [{ label: "Home", href: "#" }, { label: "Projetos", href: "#" }, { label: "Sobre mim", href: "#" }] },
      { title: "Contato e redes", links: [{ label: "LinkedIn", href: "#", external: true }, { label: "WhatsApp", href: "#", external: true }, { label: "E-mail", href: "#", external: true }] }
    ];
    return h("footer", { className: cx("mm-footer", props.className) },
      h("div", { className: "mm-footer__brand" }, wordmark(props.homeHref), h("h2", null, props.headline || "Vamos conversar?")),
      columns.map(function (col, i) {
        return h("nav", { key: i, className: "mm-footer__col", "aria-label": col.title },
          h("strong", null, col.title),
          col.links.map(function (l, j) {
            return h("a", { key: j, href: l.href }, l.label, l.external ? icons.arrowUR() : null);
          }));
      }),
      h("div", { className: "mm-footer__bottom" }, h("span", null, props.copyright || ("© " + new Date().getFullYear() + " Mariana Senciani")))
    );
  }

  /* ===================== AskMariModal =====================
     Reescrita do "Pergunte à Mari" com tokens corretos do DS: tópicos como
     FilterPill, perguntas como chips, campo = Input, enviar = botão lima.
     Fonte: MariChat.tsx (tokens originais eram ad-hoc). */
  function AskMariModal(props) {
    props = props || {};
    var topics = props.topics || ["Geral", "Cases", "Currículo", "Redes"];
    var questions = props.questions || [];
    var topic = props.topic || 0;
    // Launcher mostra a ilustração da Mari (memoji) por padrão; avatar sobrepoe.
    var avatar = props.avatar || "/_blob/fdf8a1164150eafbb1ed56d507d697de";
    return h("div", { className: cx("mm-ask", props.className) },
      props.open ? h("aside", { className: cx("mm-ask__panel", props.wide && "is-wide"), role: "dialog", "aria-label": "Pergunte à Mari" },
        h("header", { className: "mm-ask__head" },
          h("strong", null, "Pergunte à Mari"),
          h("span", { className: "mm-ask__head-actions" },
            h("button", { className: "mm-ask__icon", type: "button", "aria-label": props.wide ? "Diminuir" : "Ampliar", onClick: props.onToggleWide }, props.wide ? icons.minimize() : icons.expand()),
            h("button", { className: "mm-ask__icon", type: "button", "aria-label": "Fechar", onClick: props.onClose }, icons.close()))
        ),
        h("div", { className: "mm-ask__topics", role: "group", "aria-label": "Assuntos" },
          topics.map(function (tp, i) {
            return h("button", { key: i, type: "button", className: cx("mm-filter", "mm-filter--sm"), "aria-pressed": topic === i ? "true" : "false",
              onClick: props.onTopic ? function () { props.onTopic(i); } : undefined }, tp);
          })),
        h("div", { className: "mm-ask__questions", "aria-label": "Perguntas sugeridas" },
          questions.map(function (q, i) {
            return h("button", { key: i, type: "button", className: "mm-ask__q",
              onClick: props.onAsk ? function () { props.onAsk(q); } : undefined }, q);
          })),
        h("div", { className: "mm-ask__history" },
          props.children || h("div", { className: "mm-ask__welcome" },
            h("span", { "aria-hidden": "true" }, "✳"),
            h("h3", null, "Por onde começamos?"),
            h("p", null, "Conheça meu trabalho, explore os cases ou me conte sobre seu projeto."))),
        h("form", { className: "mm-ask__form", onSubmit: function (e) { e.preventDefault(); if (props.onSend) props.onSend(); } },
          h("input", { className: "mm-input", placeholder: "O que você quer saber?", value: props.value, onChange: props.onChange, maxLength: 500, "aria-label": "Sua pergunta" }),
          h("button", { className: "mm-ask__send", type: "submit", "aria-label": "Enviar pergunta", disabled: props.value != null && !String(props.value).trim() }, icons.send()))
      ) : null,
      h("button", { className: cx("mm-ask__launch", (props.open || props.visible) && "is-visible"), type: "button",
        onClick: props.onOpen, "aria-expanded": props.open ? "true" : "false", "aria-label": "Pergunte à Mari" },
        avatar ? h("img", { src: avatar, alt: "" }) : h("span", { className: "mm-ask__launch-mark", "aria-hidden": "true" }, "✳"),
        h("span", { className: "mm-ask__launch-label" }, "Pergunte à Mari"))
    );
  }

  /* ===================== Avatar ===================== */
  function Avatar(props) {
    props = props || {};
    var size = props.size || "md";
    return h("span", { className: cx("mm-avatar", "mm-avatar--" + size, props.className),
      title: props.name || undefined },
      props.src ? h("img", { src: props.src, alt: props.name || "" })
        : (props.initials || (props.name ? props.name.slice(0, 2) : "·")));
  }

  window.MariMou = {
    Button: Button, IconButton: IconButton,
    Input: Input, Textarea: Textarea, Select: Select,
    Checkbox: Checkbox, Radio: Radio, Switch: Switch,
    Badge: Badge, FilterPill: FilterPill, Tabs: Tabs,
    Card: Card, SpecBar: SpecBar, StepStack: StepStack, Stepper: Stepper,
    CaseCard: CaseCard, PhoneMockup: PhoneMockup, BrowserMockup: BrowserMockup,
    SiteHeader: SiteHeader, SiteFooter: SiteFooter, AskMariModal: AskMariModal,
    Avatar: Avatar,
    icons: icons
  };
})();
