function registerStudio() {
  (() => {
    const hand =
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgdmlld0JveD0iMCAwIDI0IDI0IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiPgo8cGF0aCBmaWxsPSIjMTYxNjE2IiBkPSJNNyAxaDJ2MWgxdjRoMnYxaDN2MWgydjFoMnYxaDF2N2gtMXYzaC0xdjNIN3YtM0g2di0ySDV2LTJINHYtMkgzdi0xSDJ2LTNoM3YxaDFWMmgxWiIvPgo8cGF0aCBmaWxsPSJ3aGl0ZSIgZD0iTTcgMmgydjloMVY3aDJ2NGgxVjhoMnY0aDFWOWgxdjFoMnY3aC0xdjNoLTF2Mkg4di0ySDd2LTJINnYtMkg1di0ySDR2LTFIM3YtMmgydjFoMXYzaDFaIi8+PC9zdmc+DQo=",
      bubble =
        "data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMzQgMjAiIHNoYXBlLXJlbmRlcmluZz0iY3Jpc3BFZGdlcyI+CjxwYXRoIGQ9Ik0zIDBIMzFWMUgzMlYySDMzVjNIMzRWMTRIMzNWMTVIMzJWMTZIMzFWMTdIMTJWMThIMTFWMTlIOVYyMEg3VjE5SDZWMThIN1YxN0gzVjE2SDJWMTVIMVYxNEgwVjNIMVYySDJWMUgzWiIvPgo8cGF0aCBmaWxsPSIjYjRiYWZhIiBkPSJNMyAxSDMxVjJIMzJWM0gzM1YxNEgzMlYxNUgzMVYxNkgxMVYxN0gxMFYxOEg5VjE5SDdWMThIOFYxNkgzVjE1SDJWMTRIMVYzSDJWMkgzWiIvPgo8cGF0aCBmaWxsPSIjZTFlNWZmIiBkPSJNMSAzSDMzVjEzSDMyVjE0SDMxVjE1SDExVjE2SDEwVjE3SDhWMTZIN1YxNUgzVjE0SDJWMTNIMVoiLz4KPHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0zIDFIMzFWMkgzMlYzSDMzVjEySDMyVjEzSDMxVjE0SDExVjE1SDEwVjE2SDhWMTVIN1YxNEgzVjEzSDJWMTJIMVYzSDJWMkgzWiIvPjwvc3ZnPg0K";
    if (!customElements.get("pixel-speech"))
      customElements.define(
        "pixel-speech",
        class extends HTMLElement {
          static get observedAttributes() {
            return ["text"];
          }
          constructor() {
            super();
            this.attachShadow({ mode: "open" }).innerHTML =
              `<style>:host{display:inline-block;width:var(--pixel-width,320px);max-width:100%;vertical-align:middle;container-type:inline-size}
 div{aspect-ratio:34/20;box-sizing:border-box;display:grid;place-items:center;padding:7% 10% 21%;background:url("${bubble}") center/100% 100% no-repeat;text-align:center;color:#121217;font:700 6cqw/1.42 "Microsoft YaHei",sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}span{min-width:0;max-width:100%}</style><div><span></span></div>`;
          }
          attributeChangedCallback() {
            this.shadowRoot.querySelector("span").textContent = this.text;
          }
          get text() {
            return this.getAttribute("text") || "";
          }
          set text(v) {
            this.setAttribute("text", v);
          }
        },
      );
    if (!customElements.get("pixel-hand"))
      customElements.define(
        "pixel-hand",
        class extends HTMLElement {
          constructor() {
            super();
            this.attachShadow({ mode: "open" }).innerHTML =
              `<style>:host{display:inline-block;width:var(--hand-size,56px);vertical-align:middle}img{width:100%;display:block}</style><img alt="" src="${hand}">`;
          }
        },
      );
    const style = document.createElement("style");
    style.textContent =
      '.pixel-action{cursor:url("' + hand + '") 10 2,pointer}';
    document.head.append(style);
  })();
  (() => {
    function define(tag, attrs, css, body, update) {
      if (customElements.get(tag)) return;
      customElements.define(
        tag,
        class extends HTMLElement {
          static get observedAttributes() {
            return attrs.split(" ");
          }
          constructor() {
            super();
            this.attachShadow({ mode: "open" }).innerHTML =
              "<style>:host{display:inline-block;vertical-align:middle;font-family:system-ui}*{box-sizing:border-box}" +
              css +
              "</style>" +
              body;
          }
          connectedCallback() {
            this.attributeChangedCallback();
          }
          attributeChangedCallback() {
            update(
              (s) => this.shadowRoot.querySelector(s),
              (a) => this.getAttribute(a) || "",
            );
          }
        },
      );
    }
    define(
      "talk-photo",
      "src text",
      `:host{width:260px;max-width:90%}figure{margin:0;padding:4%;background:white;box-shadow:0 10px 26px #161a3330;transform:rotate(var(--tilt,3deg))}img{width:100%;max-height:var(--height,340px);object-fit:cover;display:block}figcaption{margin:5% 2% 1%;font:bold .86em monospace;color:#142bc9;overflow-wrap:anywhere}`,
      "<figure><img><figcaption></figcaption></figure>",
      (q, g) => {
        let im = q("img");
        if (g("src") && im.getAttribute("src") !== g("src")) im.src = g("src");
        im.alt = q("figcaption").textContent = g("text");
      },
    );
    define(
      "talk-mark",
      "text",
      `:host{color:var(--ink,#193cff);font-size:1.6em;font-weight:800;position:relative;max-width:95%;overflow-wrap:anywhere}svg{position:absolute;inset:-20% -8%;width:116%;height:148%;pointer-events:none}`,
      '<span></span><svg viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M16 44C-46 2 184 -15 196 21S30 67 8 40Q0 22 46 15" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>',
      (q, g) => (q("span").textContent = g("text")),
    );
    define(
      "talk-route",
      "text",
      `:host{width:460px;max-width:100%}nav{display:flex;align-items:start}button{flex:1;min-width:0;position:relative;background:none;border:0;font:700 1em system-ui;color:#171717;cursor:pointer;overflow-wrap:anywhere}button:before{display:block;content:"";width:16px;height:16px;background:white;border:3px solid #173aff;border-radius:50%;margin:auto auto 14px}button:not(:last-child):after{content:"";position:absolute;top:11px;left:calc(50% + 10px);width:calc(100% - 20px);border-top:2px dashed #173aff}button[aria-pressed=true]{color:#173aff}button[aria-pressed=true]:before{background:#173aff;box-shadow:inset 0 0 0 3px white}`,
      "<nav></nav>",
      (q, g) => {
        let nav = q("nav");
        nav.replaceChildren();
        g("text")
          .split("|")
          .forEach((label, index) => {
            let b = document.createElement("button");
            b.textContent = label;
            b.setAttribute("aria-pressed", index === 0);
            b.onclick = () => {
              for (let el of nav.children)
                el.setAttribute("aria-pressed", el === b);
              b.dispatchEvent(
                new CustomEvent("routechange", {
                  detail: { index, label },
                  bubbles: true,
                  composed: true,
                }),
              );
            };
            nav.append(b);
          });
      },
    );

    define(
      "talk-key",
      "text src",
      `:host{width:var(--key,92px);container-type:inline-size}button{width:100%;aspect-ratio:1;border:0;cursor:pointer;border-radius:13%;padding:10%;background:linear-gradient(130deg,#fff,#dedbd7 46%,#88817b 88%);box-shadow:inset 3px 3px 6px #fff9,inset -4px -5px 7px #251d183d,0 4px 5px #0003;transition:.1s}span{display:grid;place-items:center;width:100%;height:100%;border-radius:22%;background:linear-gradient(145deg,#dedad5,#faf7f3);box-shadow:0 1px 2px white inset,3px 6px 9px #281a1444;font:bold 18cqw monospace;overflow-wrap:anywhere}:host([accent]) button{background:linear-gradient(130deg,#ffb543,#ff5b04 52%,#970e00)}:host([accent]) span{background:linear-gradient(135deg,#ff4d00,#ff8322);color:white;box-shadow:inset 1px 1px 4px #ffde60,3px 6px 8px #88110088}button:active{transform:translateY(4px) scale(.96);box-shadow:inset 0 0 10px #0005}`,
      '<button type="button"><span></span></button>',
      (q, g) => {
        if (g("src").startsWith("data:image/webp;base64,")) {
          q("button").style.background = "center/cover url(" + g("src") + ")";
          q("span").style.cssText = "background:none;box-shadow:none";
        }
        q("span").textContent = g("text");
        q("span").style.fontSize =
          Math.min(
            20,
            76 /
              Math.max(
                1,
                Array.from(g("text")).reduce(
                  (a, c) => a + (c.charCodeAt(0) > 255 ? 1 : 0.6),
                  0,
                ),
              ),
          ) + "cqw";
      },
    );
    define(
      "talk-surface",
      "mode color",
      `:host{display:block;width:100%}div{padding:var(--pad,32px);border-radius:16px}div.glass{background:#ffffff63!important;backdrop-filter:blur(18px);border:1px solid #ffffffc9;box-shadow:0 12px 32px #0d19311a}`,
      "<div><slot></slot></div>",
      (q, g) => {
        q("div").className = g("mode");
        q("div").style.backgroundColor =
          g("mode") === "solid" ? g("color") || "#ddd" : "white";
      },
    );
  })();
  (() => {
    const rgbProcessor = {
      addc(a, b) {
        for (let k of ["r", "g", "b"]) a[k] += b[k];
      },
      div(a, n) {
        for (let k of ["r", "g", "b"]) a[k] /= n;
      },
      getGrayscale(a) {
        return 0.2126 * a.r + 0.7152 * a.g + 0.0722 * a.b;
      },
    };
    const monoProcessor = {},
      mapRange = (x, a, b) => (a === b ? x : ((x - a) * 255) / (b - a));
    class AAImage {
      constructor(o) {
        this.data = o.data;
      }
      process(fn) {
        this.data.forEach(fn);
      }
    }
    /* aalib.js 2.0.0 — https://github.com/mir3z/aalib.js
The MIT License (MIT)

Copyright (c) 2017 mirz <that.mirz@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
    function aa(image, options) {
      const { width, height, colored = false } = options;

      const bw = image.width / width;
      const bh = image.height / height;

      let minMono = 255;
      let maxMono = 0;

      const data = new Array(width * height);
      let k = 0;

      for (let i = 0; i < height; i++) {
        for (let j = 0; j < width; j++) {
          const color = analyzeColors(image, ~~(j * bw), ~~(i * bh), bw, bh);

          if (color.mono > maxMono) {
            maxMono = color.mono;
          }
          if (color.mono < minMono) {
            minMono = color.mono;
          }

          data[k++] = color;
        }
      }

      const aaImage = new AAImage({
        width,
        height,
        data,
        colorProcessor: monoProcessor,
        meta: { colored },
      });

      normalizeGrayscale(aaImage, minMono, maxMono);

      return aaImage;
    }

    function analyzeColors(image, x, y, width, height) {
      const avgColor = { r: 0, g: 0, b: 0 };
      let count = 0;

      for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
          rgbProcessor.addc(avgColor, image.getAt(x + col, y + row));
          count++;
        }
      }

      rgbProcessor.div(avgColor, count);

      return {
        r: avgColor.r,
        g: avgColor.g,
        b: avgColor.b,
        mono: rgbProcessor.getGrayscale(avgColor),
      };
    }

    function normalizeGrayscale(img, a, b) {
      img.process((color) => {
        color.mono = ~~mapRange(color.mono, a, b, 0, 255);
      });
    }
    customElements.define(
      "talk-ascii",
      class extends HTMLElement {
        static get observedAttributes() {
          return ["src", "text", "color", "cols", "contrast", "mode"];
        }
        constructor() {
          super();
          this.attachShadow({ mode: "open" }).innerHTML =
            '<style>:host{display:inline-block;width:540px;max-width:100%;container-type:inline-size}pre{margin:0;text-align:left;font-family:"Courier New",monospace;font-weight:bold;line-height:1;white-space:pre;font-variant-ligatures:none}</style><pre></pre>';
        }
        connectedCallback() {
          this.attributeChangedCallback();
        }
        attributeChangedCallback() {
          clearTimeout(this.timer);
          this.timer = setTimeout(() => this.paint(), 20);
        }
        get ascii() {
          return this.shadowRoot.querySelector("pre").textContent;
        }
        async paint() {
          const a = (k) => this.getAttribute(k),
            p = this.shadowRoot.querySelector("pre"),
            im = new Image();
          im.src = a("src") || "";
          try {
            await im.decode();
          } catch {
            p.textContent = "请选择可读取的图片";
            return;
          }
          if (im.src !== new URL(a("src") || "", document.baseURI).href) return;
          const w = Math.min(200, Math.max(32, +a("cols") || 110)),
            h = Math.max(
              1,
              Math.min(220, Math.round(((w * im.height) / im.width) * 0.6)),
            );
          let c = document.createElement("canvas");
          c.width = w * 3;
          c.height = h * 5;
          let x = c.getContext("2d");
          x.fillStyle = "white";
          x.fillRect(0, 0, c.width, c.height);
          x.drawImage(im, 0, 0, c.width, c.height);
          let d;
          try {
            d = x.getImageData(0, 0, c.width, c.height).data;
          } catch {
            p.textContent = "请通过编辑器导入本地图片";
            return;
          }
          const data = aa(
            {
              width: c.width,
              height: c.height,
              getAt(x, y) {
                const i = 4 * (x + y * c.width);
                return { r: d[i], g: d[i + 1], b: d[i + 2] };
              },
            },
            { width: w, height: h },
          ).data;
          const ramp = Array.from(a("text") || " .:-=+*#%@"),
            k = +a("contrast") || 1,
            bin = a("mode") === "binary";
          let lines = [],
            tones = [];
          for (let y = 0; y < h; y++) {
            let row = "";
            for (let j = 0; j < w; j++) {
              let i = y * w + j,
                v = Math.min(
                  1,
                  Math.max(0, (0.5 - data[i].mono / 255) * k + 0.5),
                );
              if (bin) v = Math.min(1, v * 2.3);
              tones.push(v);
              row += bin
                ? v > ((i * 1777 + y * 7919) % 997) / 997
                  ? "01!0"[(i * 17 + y * 13) % 4]
                  : " "
                : ramp[Math.round(v * (ramp.length - 1))];
            }
            lines.push(row);
          }
          p.style.color = a("color") || "#173aff";
          p.style.fontSize = 166 / w + "cqw";
          p.replaceChildren();
          const frag = document.createDocumentFragment();
          lines.forEach((line, y) => {
            let last = -1,
              span;
            Array.from(line).forEach((ch, j) => {
              const tone = Math.round(tones[y * w + j] * 12);
              if (tone !== last) {
                span = document.createElement("span");
                span.style.opacity = 0.15 + (0.85 * tone) / 12;
                frag.append(span);
                last = tone;
              }
              span.append(ch);
            });
            if (y < h - 1) frag.append("\n");
          });
          p.append(frag);
        }
      },
    );
    customElements.define(
      "talk-fix",
      class extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: "open" }).innerHTML =
            `<style>:host{display:inline-block;width:var(--size,82px)}i{display:block}i{aspect-ratio:11;background:linear-gradient(#494847,#eee 32%,#aaa 58%,#3e3836);border-radius:5px;box-shadow:1px 2px 3px #0004;transform:rotate(-2deg)}:host([kind=tape]) i{aspect-ratio:3.4;clip-path:polygon(1% 4%,97% 0,100% 93%,0 100%,2% 70%,0 48%);border-radius:0;background:linear-gradient(176deg,#c4ab7399,#efd7a7ce 42%,#ddbe7fa8 47%,#f0dbb7de),repeating-linear-gradient(89deg,#bba78155 0 1px,transparent 1px 3px)}svg{display:none;width:100%;filter:drop-shadow(2px 4px 2px #10101044)}:host([kind=pin]) i{display:none}:host([kind=pin]) svg{display:block}</style><i></i><svg viewBox="0 0 100 100"><defs><linearGradient id="silver"><stop stop-color="#383734"/><stop offset=".23" stop-color="#fff"/><stop offset=".42" stop-color="#999"/><stop offset=".56" stop-color="#161616"/><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#666"/></linearGradient><radialGradient id="top" cx=".34" cy=".23" r=".8"><stop stop-color="#fff"/><stop offset=".75" stop-color="#c2c1bc"/><stop offset="1" stop-color="#545455"/></radialGradient></defs><g transform="rotate(44 50 50)" fill="url(#silver)"><path d="M47 63h6l-3 49Z"/><rect x="28" y="48" width="44" height="17" rx="7"/><ellipse cx="50" cy="49" rx="22" ry="10" fill="url(#top)"/><path d="M40 14h20l2 35q-12 8-24 0Z"/><rect x="32" y="7" width="36" height="12" rx="6"/><ellipse cx="50" cy="9" rx="18" ry="8" fill="url(#top)"/></g></svg>`;
        }
      },
    );
    customElements.define(
      "talk-frame",
      class extends HTMLElement {
        static get observedAttributes() {
          return ["src", "text", "kind"];
        }
        constructor() {
          super();
          this.attachShadow({ mode: "open" }).innerHTML =
            `<style>:host{display:inline-block;width:290px;max-width:90%;container-type:inline-size}figure{margin:0;padding:7% 4% 6%;position:relative;background:linear-gradient(115deg,#eee,#fff 53%,#eee);box-shadow:-4px 6px 11px #0003,0 0 1px #555}img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover}figcaption{margin-top:6%;font:600 4.5cqw monospace;color:#333;overflow-wrap:anywhere}talk-fix{position:absolute;left:50%;top:3.5%;transform:translate(-50%,-50%);--size:15%}:host([kind=tape]) talk-fix{--size:32%;top:0}:host([kind=tape]) img{aspect-ratio:1}:host([kind=pin]) talk-fix{--size:17%;top:0;left:55%}</style><figure><img><figcaption></figcaption><talk-fix></talk-fix></figure>`;
        }
        attributeChangedCallback() {
          const q = (s) => this.shadowRoot.querySelector(s);
          q("img").src = this.getAttribute("src") || "";
          q("figcaption").textContent = q("img").alt =
            this.getAttribute("text") || "";
          q("talk-fix").setAttribute(
            "kind",
            this.getAttribute("kind") || "staple",
          );
        }
      },
    );
  })();
}
registerStudio();
