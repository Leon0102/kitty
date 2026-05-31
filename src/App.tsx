import { Moon, Music, Music2, Sun } from 'lucide-react';
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { KittyGiftScene } from './components/KittyGiftScene';
import { useGentleMusic } from './hooks/useGentleMusic';

function App() {
  const [nightMode, setNightMode] = useState(false);
  const [muted, setMuted] = useState(true);
  const { start, stop } = useGentleMusic();
  const startedAudio = useRef(false);

  const toggleMuted = useCallback(() => {
    setMuted((current) => {
      const nextMuted = !current;
      if (nextMuted) {
        stop();
      } else {
        startedAudio.current = true;
        start();
      }
      return nextMuted;
    });
  }, [start, stop]);

  useEffect(() => {
    if (!muted && startedAudio.current) {
      start();
    }

    return () => stop();
  }, [muted, start, stop]);

  return (
    <main className={nightMode ? 'app app--night' : 'app'}>
      <div className="scene-shell">
        <Suspense fallback={<div className="loader">Preparing your gift...</div>}>
          <KittyGiftScene nightMode={nightMode} />
        </Suspense>
      </div>

      <div className="controls" aria-label="Scene controls">
        <button
          type="button"
          className="icon-button"
          onClick={() => setNightMode((current) => !current)}
          aria-label={nightMode ? 'Switch to day mode' : 'Switch to night mode'}
          title={nightMode ? 'Day mode' : 'Night mode'}
        >
          {nightMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          type="button"
          className="icon-button"
          onClick={toggleMuted}
          aria-label={muted ? 'Play music' : 'Mute music'}
          title={muted ? 'Play music' : 'Mute music'}
        >
          {muted ? <Music size={20} /> : <Music2 size={20} />}
        </button>
      </div>
    </main>
  );
}

export default App;
