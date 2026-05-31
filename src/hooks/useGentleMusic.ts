import { useCallback, useRef } from 'react';

type MusicHandle = {
  context: AudioContext;
  timer: number;
};

const AudioContextCtor = window.AudioContext || window.webkitAudioContext;

export function useGentleMusic() {
  const handle = useRef<MusicHandle | null>(null);

  const stop = useCallback(() => {
    if (handle.current) {
      window.clearInterval(handle.current.timer);
      void handle.current.context.close();
      handle.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (handle.current || !AudioContextCtor) {
      return;
    }

    const context = new AudioContextCtor();
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 783.99];
    let index = 0;

    const playNote = () => {
      const now = context.currentTime;
      const gain = context.createGain();
      const oscillator = context.createOscillator();
      const filter = context.createBiquadFilter();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(notes[index % notes.length], now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.035, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

      oscillator.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);

      oscillator.start(now);
      oscillator.stop(now + 0.95);
      index += 1;
    };

    playNote();
    const timer = window.setInterval(playNote, 1200);
    handle.current = { context, timer };
  }, []);

  return { start, stop };
}
