const lines = [
  'const studio = new SuperYvid_ed({ mode: "NEON" });',
  'studio.connect("media-bank", { local: true });',
  'const timeline = await studio.createSequence("NEON_PULSE");',
  'timeline.addTrack("V1", { codec: "av1" });',
  'timeline.addTrack("A1", { waveform: "live" });',
  'await timeline.compile({ resolution: "4K" });',
  'studio.effects.apply("chromatic-dream");',
  'render.frameRate = 24; // cinematic mode',
  'exporter.optimize({ glow: true, vibe: 9001 });',
  'console.log("the future is rendering...");',
  'await studio.publish("https://supery613.github.io/SuperYvid_ed/");',
];

const panel = document.createElement('section');
panel.className = 'code-stream';
panel.setAttribute('aria-label', 'Live coding terminal');
panel.innerHTML = '<div class="code-stream-head"><span><span class="code-lights"><i></i><i></i><i></i></span> &nbsp; LIVE BUILD // TERMINAL_01</span><b>● AUTO-CODING</b></div><div class="code-stream-body" aria-live="polite"></div><div class="code-stream-foot">PROCESS: NEON_EDIT_CORE <strong>RUNNING ▸</strong></div>';
document.body.append(panel);

const body = panel.querySelector('.code-stream-body');
let lineNumber = 1;
let sourceIndex = 0;

function typeLine() {
  const source = lines[sourceIndex % lines.length];
  const row = document.createElement('div');
  row.className = 'code-line';
  row.innerHTML = `<span class="ln">${String(lineNumber).padStart(2, '0')}</span><span class="prompt">›</span> <span class="typed"></span><span class="code-caret"></span>`;
  body.append(row);
  const typed = row.querySelector('.typed');
  let character = 0;
  const typeCharacter = () => {
    if (!row.isConnected) return;
    typed.textContent = source.slice(0, ++character);
    body.scrollTop = body.scrollHeight;
    if (character < source.length) window.setTimeout(typeCharacter, 22 + Math.random() * 36);
    else {
      row.querySelector('.code-caret')?.remove();
      lineNumber += 1;
      sourceIndex += 1;
      while (body.children.length > 5) body.firstElementChild.remove();
      window.setTimeout(typeLine, 230);
    }
  };
  typeCharacter();
}

typeLine();
