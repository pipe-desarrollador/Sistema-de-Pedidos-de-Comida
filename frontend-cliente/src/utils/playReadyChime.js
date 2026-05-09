const READY_SOUND_PATH = `${import.meta.env.BASE_URL}pedidos-ya-ding-dong.mp3`;

/** Reproduce el tono sintético de respaldo (si el MP3 falla). */
function playSynthFallback() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) {
    return;
  }
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(523.25, ctx.currentTime);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.28);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.3);
}

/** Cuando el pedido pasa a "listo" — usa `public/pedidos-ya-ding-dong.mp3`. */
export function playReadyChime() {
  try {
    const audio = new Audio(READY_SOUND_PATH);
    audio.volume = 0.75;
    const p = audio.play();
    if (p !== undefined) {
      p.catch(() => {
        playSynthFallback();
      });
    }
  } catch {
    try {
      playSynthFallback();
    } catch {
      /* sin audio */
    }
  }
}
