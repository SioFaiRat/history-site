import { useState, useRef, useEffect } from 'react';

const playlist = [
  { title: 'Катюша', file: '/audio/pesni_voennyh_let_-_katyusha.mp3' },
  { title: 'Смуглянка', file: '/audio/pesni_voennyh_let_-_smuglyanka_www.hotplayer.ru_.mp3' },
  { title: 'В землянке', file: '/audio/Марк Бернес - Землянка (hitmo.net).mp3' },
  { title: 'Священная война', file: '/audio/3._svyashchennaya_voyna_.mp3' },
];

export default function AudioPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => {
          console.error('Ошибка воспроизведения:', err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const toggleTrack = (trackTitle) => {
    if (currentTrack === trackTitle) {
      // Если кликнули на уже играющий трек — пауза/воспроизведение
      setIsPlaying(!isPlaying);
    } else {
      // Если кликнули на другой трек — переключить
      setCurrentTrack(trackTitle);
      setIsPlaying(true);
    }
  };

  return (
    <div className="audio-player">
      <button
        className="audio-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '✕ Закрыть' : '♪ Музыка военных лет'}
      </button>

      {isOpen && (
        <div className="audio-playlist">
          <h4>Песни военных лет</h4>
          <ul>
            {playlist.map((song) => (
              <li key={song.title} className={`track ${currentTrack === song.title ? 'active' : ''}`}>
                <button onClick={() => toggleTrack(song.title)}>
                  {currentTrack === song.title && isPlaying ? '⏸' : '▶'} {song.title}
                </button>
              </li>
            ))}
          </ul>
          {currentTrack && (
            <audio
              ref={audioRef}
              src={`${import.meta.env.BASE_URL}${playlist.find(t => t.title === currentTrack).file.replace(/^\//, '')}`}
              onEnded={() => setIsPlaying(false)}
            />
          )}
        </div>
      )}
    </div>
  );
}
