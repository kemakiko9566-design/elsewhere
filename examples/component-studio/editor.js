const $ = (id) => document.getElementById(id),
  items = [
    [
      "组合示例",
      "照片与文字组合。",
      [
        "从想法到原型",
        "先做一个能运行的小实验。",
        "放入照片，记下做出选择的那一刻。",
        "下一步，你会改什么？",
        "ELSEWHERE / 01",
      ],
    ],
    ["对话框", "文字支持换行。", ["还记得这次爬山吗？"]],
    ["像素指针", "悬停按钮体验指针。", ["打开相册"]],
    ["照片贴纸", "选择本地照片替换，导出时自动内嵌。", ["ELSEWHERE / 01"]],
    ["手绘标注", "适合圈出一个关键词。", ["从 Demo 到产品"]],
    ["路线节点", "用 | 分隔，点击节点可切换。", ["出发|做出原型|创业尝试"]],
    [
      "立体键帽",
      "用 | 分隔文字。可导入一张无字方形键帽照片作为键面。",
      ["don’t|give|up|→|do|it"],
    ],
    ["背景容器", "容器中可以放入任意网页元素。", ["把想法做出来。"]],
    [
      "ASCII 字符画",
      "导入照片，字符按从浅到深排列。数字模式固定使用 01!。",
      [" .:-=+*#%@"],
    ],
    ["相纸边框", "更换照片、图注与固定方式。", ["ELSEWHERE / 01"]],
    ["固定件", "单独调用订书钉、纸胶带或图钉。", []],
  ];
let fix = { 9: "staple", 10: "pin" },
  cols = 108,
  contrast = 1.1,
  method = "shade";
let idx = 0,
  values = items.map((t) => t[2].slice()),
  pics = {},
  modes = { 6: "solid", 7: "glass" },
  colors = { 6: "#dadada", 7: "#d6ddff", 8: "#173aff" };
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("\n", "&#10;");
function render() {
  let [a, b, c, d, e] = values[idx].map(esc),
    src = pics[idx] || photo,
    mode = modes[idx],
    col = colors[idx],
    pic =
      '<talk-photo src="' +
      src +
      '" text="' +
      (idx === 0 ? e : a) +
      '"></talk-photo>';
  let keys = (a || "")
    .split("|")
    .map(
      (v, i) =>
        "<talk-key " +
        (pics[6] ? 'src="' + pics[6] + '" ' : "") +
        'variant="' +
        [0, 0, 1, 0, 2, 3][i % 6] +
        '" ' +
        (i % 3 === 0 ? "accent " : "") +
        'text="' +
        v +
        '"></talk-key>',
    )
    .join("");
  let wrap = (content) =>
    '<talk-surface mode="' +
    mode +
    '" color="' +
    col +
    '" style="--pad:22px">' +
    content +
    "</talk-surface>";
  let body = [
    `<div style="container-type:inline-size;width:100%;background:white;color:#131419;font-family:system-ui"><div style="display:grid;box-sizing:border-box;grid-template-columns:56% 38%;gap:6%;align-items:center;min-height:56.25cqw;padding:6%;text-align:left;font-size:2.35cqw;line-height:1.65"><div style="overflow-wrap:anywhere"><strong style="font:700 1.7cqw monospace;color:#173aff">02　/　DESIGN STUDY</strong><h2 style="font-size:4.6cqw;line-height:1.2;margin:3cqw 0">${a}</h2><p>${b}</p><p>${c}</p><strong style="color:#173aff">${d}</strong></div>${pic.replace("src=", 'style="width:100%;--height:37cqw;font-size:1.7cqw" src=')}</div></div>`,
    '<pixel-speech text="' + a + '"></pixel-speech>',
    '<button class="pixel-action" style="background:white;border:2px solid;padding:12px;font-size:18px">' +
      a +
      "</button><pixel-hand></pixel-hand>",
    pic,
    '<talk-mark text="' + a + '"></talk-mark>',
    '<talk-route text="' + a + '"></talk-route>',
    wrap(
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px;max-width:450px;margin:auto;--key:100%">' +
        keys +
        "</div>",
    ),
    wrap("<h2>" + a + "</h2>"),
    '<talk-ascii src="' +
      (pics[8] || photo) +
      '" text="' +
      a +
      '" color="' +
      col +
      '" cols="' +
      cols +
      '" contrast="' +
      contrast +
      '" mode="' +
      method +
      '"></talk-ascii>',
    '<talk-frame kind="' +
      fix[9] +
      '" src="' +
      src +
      '" text="' +
      a +
      '"></talk-frame>',
    '<talk-fix kind="' + fix[10] + '"></talk-fix>',
  ][idx];
  $("view").innerHTML = body;
  document.querySelector("section").className =
    idx === 0 ? "story" : mode === "glass" ? "glass" : "";
  $("code").value = '<script src="components.js"><\/script>\n' + body;
  $("feedback").textContent = "";
}
function select(i) {
  idx = i;
  document
    .querySelectorAll("nav button")
    .forEach((b, j) => b.classList.toggle("active", i === j));
  $("name").textContent = items[i][0];
  $("tips").textContent = items[i][1];
  $("fields").replaceChildren();
  values[i].forEach((v, j) => {
    let t = document.createElement("textarea");
    t.rows = i === 0 && [1, 2].includes(j) ? 3 : 1;
    t.value = v;
    t.setAttribute(
      "aria-label",
      i === 0 ? ["标题", "起因", "转折", "结尾", "图注"][j] : "文字",
    );
    t.oninput = () => {
      values[i][j] = t.value;
      render();
    };
    $("fields").append(t);
  });
  if ([0, 3, 6, 8, 9].includes(i)) {
    let f = document.createElement("input");
    f.type = "file";
    f.accept = "image/*";
    f.onchange = async () => {
      if (!f.files[0]) return;
      let im = await createImageBitmap(f.files[0]),
        c = document.createElement("canvas"),
        scale = Math.min(1, 1800 / Math.max(im.width, im.height));
      c.width = im.width * scale;
      c.height = im.height * scale;
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      pics[i] = c.toDataURL("image/webp", 0.89);
      im.close();
      render();
    };
    $("fields").append(f);
  }
  if (i === 6 || i === 7) {
    let s = document.createElement("select");
    s.innerHTML =
      '<option value="white">纯白</option><option value="solid">纯色</option><option value="glass">毛玻璃</option>';
    s.value = modes[i];
    s.onchange = () => {
      modes[i] = s.value;
      render();
    };
    $("fields").append(s);
  }
  if (i === 8 || i >= 9) {
    let menu = document.createElement("select");
    menu.innerHTML =
      i === 8
        ? '<option value="shade">灰度字符</option><option value="binary">数字网点</option>'
        : '<option value="staple">订书钉</option><option value="tape">胶带</option><option value="pin">图钉</option>';
    menu.value = i === 8 ? method : fix[i];
    menu.onchange = () => {
      if (i === 8) method = menu.value;
      else fix[i] = menu.value;
      render();
    };
    $("fields").append(menu);
  }
  if (i === 8) {
    for (let [t, min, max, step, val] of [
      ["列数", 40, 180, 2, cols],
      ["对比度", 0.3, 2.5, 0.1, contrast],
    ]) {
      let input = document.createElement("input"),
        l = document.createElement("label");
      Object.assign(input, { type: "range", min, max, step, value: val });
      l.textContent = t + " " + val;
      input.oninput = () => {
        if (t === "列数") cols = input.value;
        else contrast = input.value;
        l.textContent = t + " " + input.value;
        render();
      };
      $("fields").append(l, input);
    }
    let btn = document.createElement("button");
    btn.textContent = "复制纯文本";
    btn.onclick = async () => {
      let text = document.querySelector("talk-ascii").ascii;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        $("feedback").textContent = "字符已复制";
      } catch {
        let t = document.createElement("textarea");
        t.value = text;
        $("fields").append(t);
        t.select();
      }
    };
    $("fields").append(btn);
  }
  if (i >= 6 && i <= 8) {
    let f = document.createElement("input");
    f.type = "color";
    f.value = colors[i];
    f.oninput = () => {
      colors[i] = f.value;
      render();
    };
    $("fields").append(i === 8 ? "字符颜色" : "纯色背景颜色", f);
  }
  render();
}
items.forEach(([title], i) => {
  let b = document.createElement("button");
  b.textContent = title;
  b.onclick = () => select(i);
  document.querySelector("nav").append(b);
});
$("reset").onclick = () => {
  values[idx] = items[idx][2].slice();
  delete pics[idx];
  if (idx === 8) {
    cols = 108;
    contrast = 1.1;
    method = "shade";
  }
  if (idx >= 9) fix[idx] = idx === 9 ? "staple" : "pin";
  if (idx >= 6 && idx <= 8)
    colors[idx] = ["#dadada", "#d6ddff", "#173aff"][idx - 6];
  if (idx === 6 || idx === 7) modes[idx] = idx === 6 ? "solid" : "glass";
  select(idx);
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("code").value);
    $("feedback").textContent = "已复制";
  } catch {
    $("code").select();
    $("feedback").textContent = "按 Ctrl+C 复制";
  }
};
const runtime = "(" + registerStudio.toString() + ")()";
const canvas = document.createElement("canvas");
canvas.width = 640;
canvas.height = 760;
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#ecebe7";
ctx.fillRect(0, 0, 640, 760);
ctx.fillStyle = "#173aff";
ctx.beginPath();
ctx.arc(320, 320, 244, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = "white";
ctx.font = "bold 300px Arial";
ctx.fillText("Aa", 125, 420);
ctx.fillStyle = "#131319";
ctx.font = "bold 48px monospace";
ctx.fillText("ELSEWHERE / 01", 110, 685);
const photo = canvas.toDataURL("image/webp");
function standalone() {
  return (
    '<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;display:grid;place-items:center;min-height:100vh;text-align:center;font-family:system-ui}main{width:' +
    (!idx ? "min(100%,177.78vh)" : "min(95%,650px)") +
    "}" +
    (modes[idx] === "glass"
      ? "body{background:linear-gradient(120deg,#99b3ff,#ffe1d1)}"
      : "") +
    "</style><main>" +
    $("code").value.replace(' src="components.js">', () => ">" + runtime) +
    "</main>"
  );
}
$("save").onclick = () => {
  let a = document.createElement("a");
  a.download = items[idx][0] + ".html";
  a.href = URL.createObjectURL(new Blob([standalone()], { type: "text/html" }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
select({ keys: 6, ascii: 8, frame: 9, fix: 10 }[location.hash.slice(1)] ?? 6);
