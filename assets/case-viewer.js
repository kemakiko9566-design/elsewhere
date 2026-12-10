const layout = document.querySelector('.case-layout');
const sourcePane = document.getElementById('source-pane');
const divider = document.getElementById('case-divider');

async function showSource() {
  const status = document.getElementById('source-status');
  try {
    const response = await fetch(sourcePane.dataset.source);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const code = (await response.text()).replace(/\r\n/g, '\n').replace(/\n$/, '');
    document.getElementById('source-code').textContent = code;
    document.getElementById('source-lines').textContent = code.split('\n').map((_, index) => index + 1).join('\n');
    status.hidden = true;
    document.getElementById('source-reader').hidden = false;
  } catch {
    status.textContent = '源码加载失败，请刷新后重试。';
  }
}

function sourceLimits() {
  const style = getComputedStyle(layout);
  const min = parseFloat(style.getPropertyValue('--source-min'));
  const max = layout.clientWidth - divider.offsetWidth - parseFloat(style.getPropertyValue('--stage-min'));
  return { min, max };
}

function updateDividerValue() {
  if (divider.offsetWidth === 0) return;
  const { min, max } = sourceLimits();
  const percentage = (value) => Math.round(value / layout.clientWidth * 100);
  divider.setAttribute('aria-valuemin', percentage(min));
  divider.setAttribute('aria-valuemax', percentage(max));
  divider.setAttribute('aria-valuenow', percentage(sourcePane.getBoundingClientRect().width));
}

function resizeSource(width) {
  const { min, max } = sourceLimits();
  const fraction = Math.max(min, Math.min(max, width)) / layout.clientWidth;
  layout.style.setProperty('--source-width', `${fraction * 100}%`);
  updateDividerValue();
}

divider.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || !event.isPrimary) return;
  divider.setPointerCapture(event.pointerId);
  layout.classList.add('is-resizing');
});

divider.addEventListener('pointermove', (event) => {
  if (!divider.hasPointerCapture(event.pointerId)) return;
  resizeSource(event.clientX - layout.getBoundingClientRect().left - divider.offsetWidth / 2);
});

divider.addEventListener('lostpointercapture', () => layout.classList.remove('is-resizing'));

divider.addEventListener('keydown', (event) => {
  const width = sourcePane.getBoundingClientRect().width;
  const { min, max } = sourceLimits();
  const positions = { ArrowLeft: width - 20, ArrowRight: width + 20, Home: min, End: max };
  if (!Object.hasOwn(positions, event.key)) return;
  event.preventDefault();
  resizeSource(positions[event.key]);
});

new ResizeObserver(updateDividerValue).observe(layout);
showSource();
