import { useState } from 'react';

export default function AudioPlayer() {
  const [isOpen, setIsOpen] = useState(false);

  const playlist = [
    {
      title: 'Катюша',
      embedUrl: 'https://vk.ru/audio17041898_456240901_eb45d44d391df7b89b',
    },
    {
      title: 'Смуглянка',
      embedUrl: 'https://vk.com/video_ext.php?oid=-286577&id=456240150',
    },
    {
      title: 'В землянке',
      embedUrl: 'https://vk.com/video_ext.php?oid=-60958526&id=456289804',
    },
    {
      title: 'Тёмная ночь',
      embedUrl: 'https://vk.com/video_ext.php?oid=-35758136&id=171071592',
    },
    {
      title: 'Священная война',
      embedUrl: 'https://vk.com/video_ext.php?oid=-60958526&id=456283234',
    },
  ];

  return (
    <div className="audio-player">
      <button
        className="audio-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '✕ Закрыть плеер' : '♪ Музыка военных лет'}
      </button>

      {isOpen && (
        <div className="audio-playlist">
          <h4>Песни военных лет</h4>
          <ul>
            {playlist.map((song) => (
              <li key={song.title}>
                <iframe
                  src={song.embedUrl}
                  title={song.title}
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  className="audio-iframe"
                ></iframe>
                <span>{song.title}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
