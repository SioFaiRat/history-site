import { useState, useRef } from 'react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="audio-player">
      <audio ref={audioRef} loop>
        <source src="/audio/wwii-theme.mp3" type="audio/mpeg" />
      </audio>
      <button onClick={togglePlay} className="audio-button">
        {isPlaying ? '⏸ Выключить музыку' : '▶ Включить музыку'}
      </button>
    </div>
  );
}
