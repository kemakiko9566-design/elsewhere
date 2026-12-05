let sdf;
let backgroundCanvas;
let voiceInput;
let reduceMotion;
let voiceGain = 1;
const pointer = { x: 0, y: 0 };
const motionX = { value: 0, velocity: 0 };
const motionY = { value: 0, velocity: 0 };
const response = 12;

function setup() {
  const canvas = createCanvas(512, 512, WEBGL);
  canvas.parent('shader-background');
  backgroundCanvas = canvas.elt;
  syncRenderDensity();

  sdf = createShaderPark(() => {
    let radius1 = input();
    let radius2 = input();

    let point = getSpace();
    let tint = smoothstep(-0.64, 0.65, point.x * 0.70 + point.y * 0.74);
    color(
      mix(0.28, 0.76, tint),
      mix(0.065, 0.55, tint),
      mix(0.72, 0.98, tint)
    );
    metal(0.36);
    shine(0.60);
    displace(-0.25, 0, 0);
    blend(0.1);
    sphere(radius1);

    displace(0.5, 0, 0);
    sphere(radius2);
  });

  voiceInput = createVoiceInput(document.getElementById('voice-toggle'), document.getElementById('voice-status'));
  const voiceOptions = document.getElementById('voice-response');
  voiceGain = Number(voiceOptions.querySelector(':checked').value);
  voiceOptions.addEventListener('change', (event) => { voiceGain = Number(event.target.value); });
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    noLoop();
    return;
  }

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    pointer.x = map(event.clientX, 0, window.innerWidth, -1, 1, true);
    pointer.y = map(event.clientY, 0, window.innerHeight, -1, 1, true);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', centerPointer);
  window.addEventListener('blur', centerPointer);
}

function syncRenderDensity() {
  const displaySize = backgroundCanvas.getBoundingClientRect().width;
  if (displaySize <= 0) return;

  const deviceScale = Math.min(window.devicePixelRatio || 1, 2);
  const renderSize = Math.min(2200, Math.ceil(displaySize * deviceScale));
  const density = renderSize / width;

  if (density !== pixelDensity()) {
    pixelDensity(density);
  }
}

function windowResized() {
  syncRenderDensity();
  if (!isLooping()) redraw();
}

function centerPointer() {
  pointer.x = 0;
  pointer.y = 0;
}

function follow(state, target, seconds) {
  // Exact critically damped spring update for a fixed target during this frame.
  const offset = state.value - target;
  const slope = state.velocity + response * offset;
  const decay = Math.exp(-response * seconds);
  state.value = target + (offset + slope * seconds) * decay;
  state.velocity = (state.velocity - response * slope * seconds) * decay;
}

function draw() {
  clear();
  const seconds = Math.min(deltaTime / 1000, 0.05);
  const listening = voiceInput.active;
  follow(motionX, listening ? 0 : pointer.x, seconds);
  follow(motionY, listening ? 0 : pointer.y, seconds);

  const voice = voiceInput.sample(seconds);
  const voiceMotion = reduceMotion ? 0.35 : 1;
  // Lower the resting radius while listening, and keep the existing peak radius.
  const visualLoudness = Math.pow(voice.loudness, 0.72);
  const restContraction = 0.075 * voice.listening;
  const expansion = visualLoudness * (0.155 + voice.pitch * 0.025 + restContraction) * 0.9 * voiceGain;
  const radiusResponse = (expansion - restContraction) * voiceMotion;
  sdf.shader.setUniform('radius1', 0.34 + motionX.value * 0.10 + radiusResponse);
  sdf.shader.setUniform('radius2', 0.28 + motionY.value * 0.10 + radiusResponse);
  sdf.draw();

  if (reduceMotion && !listening && voice.listening < 0.002 && voice.loudness < 0.002 && Math.abs(voice.pitch) < 0.002) {
    noLoop();
  }
}

function createVoiceInput(button, status) {
  let capture = null;
  let targetLoudness = 0;
  let targetPitch = 0;
  const voice = { loudness: 0, pitch: 0, listening: 0 };

  function stop(message = '') {
    const session = capture;
    capture = null;
    session?.stream?.getTracks().forEach((track) => track.stop());
    if (session && session.context.state !== 'closed') {
      session.context.close().catch(() => {});
    }
    targetLoudness = 0;
    targetPitch = 0;
    button.disabled = false;
    button.setAttribute('aria-pressed', 'false');
    status.textContent = message;
  }

  button.addEventListener('click', async () => {
    if (capture) {
      stop();
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!navigator.mediaDevices?.getUserMedia || !AudioContextClass) {
      status.textContent = '此预览无法访问麦克风。';
      return;
    }

    button.disabled = true;
    status.textContent = '正在等待麦克风权限…';
    let session;

    try {
      session = { context: new AudioContextClass(), nextSample: 0 };
      capture = session;
      await session.context.resume();
      if (capture !== session) return;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: { autoGainControl: false } });
      if (capture !== session) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      session.stream = stream;
      const analyser = session.context.createAnalyser();
      analyser.fftSize = 4096;
      session.source = session.context.createMediaStreamSource(stream);
      session.source.connect(analyser);
      session.samples = new Float32Array(analyser.fftSize);
      session.pitchCurve = new Float32Array(Math.ceil(session.context.sampleRate / 75) + 2);
      session.analyser = analyser;
      stream.getAudioTracks().forEach((track) => track.addEventListener('ended', () => {
        if (capture === session) stop('麦克风已断开。');
      }));
      button.disabled = false;
      button.setAttribute('aria-pressed', 'true');
      status.textContent = '正在聆听 · 再点一次停止';
      if (!isLooping()) loop();
    } catch (error) {
      if (session && capture !== session) return;
      const message = error.name === 'NotAllowedError'
        ? '麦克风未获授权。'
        : '无法打开麦克风。';
      stop(message);
    }
  });

  window.addEventListener('pagehide', () => stop());

  return {
    get active() { return Boolean(capture?.analyser); },

    sample(seconds) {
      const listening = Boolean(capture?.analyser);
      const now = performance.now();
      if (listening && now >= capture.nextSample) {
        capture.nextSample = now + 24;
        capture.analyser.getFloatTimeDomainData(capture.samples);
        targetLoudness = measureLoudness(capture.samples, capture.context.sampleRate);
        const hz = targetLoudness > 0.04
          ? estimatePitch(capture.samples, capture.context.sampleRate, capture.pitchCurve)
          : 0;
        targetPitch = hz > 0 ? Math.max(-1, Math.min(1, Math.log2(hz / 185))) : 0;
      }

      const loudnessTime = targetLoudness > voice.loudness ? 0.030 : 0.060;
      voice.loudness += (targetLoudness - voice.loudness) * (1 - Math.exp(-seconds / loudnessTime));
      voice.pitch += (targetPitch - voice.pitch) * (1 - Math.exp(-seconds / 0.16));
      voice.listening += (Number(listening) - voice.listening) * (1 - Math.exp(-seconds / 0.10));
      return voice;
    },
  };
}

function measureLoudness(samples, sampleRate) {
  // Pitch uses the full buffer. A short, recent window lets loudness fall between syllables.
  const windowSize = Math.min(samples.length, Math.max(1, Math.round(sampleRate * 0.020)));
  let energy = 0;
  for (let i = samples.length - windowSize; i < samples.length; i++) {
    energy += samples[i] * samples[i];
  }
  const db = 10 * Math.log10(Math.max(energy / windowSize, 1e-12));
  return Math.max(0, Math.min(1, (db + 49) / 32));
}

function estimatePitch(samples, sampleRate, curve) {
  const stride = Math.max(1, Math.floor(sampleRate / 12000));
  const rate = sampleRate / stride;
  const minPeriod = Math.floor(rate / 500);
  const maxPeriod = Math.ceil(rate / 75);
  const comparisons = Math.floor(samples.length / stride) - maxPeriod - 1;
  let totalDifference = 0;
  curve[0] = 1;

  // A repeated waveform has a small normalized difference at its period.
  for (let period = 1; period <= maxPeriod + 1; period++) {
    let difference = 0;
    for (let i = 0; i < comparisons; i++) {
      const error = samples[i * stride] - samples[(i + period) * stride];
      difference += error * error;
    }
    totalDifference += difference;
    curve[period] = totalDifference > 0 ? (period * difference) / totalDifference : 1;
  }

  for (let period = minPeriod; period <= maxPeriod; period++) {
    const left = curve[period - 1];
    const middle = curve[period];
    const right = curve[period + 1];
    if (middle < 0.18 && middle <= left && middle < right) {
      const adjustment = (left - right) / (2 * (left - 2 * middle + right));
      return rate / (period + adjustment);
    }
  }
  return 0;
}
