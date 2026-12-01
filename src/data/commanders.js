export const commanders = [
  {
    id: 'chuykov-volgograd',
    name: 'Чуйков Василий Иванович',
    role: 'Командующий 62-й армией',
    cityId: 'volgograd',
    biography: 'Под его командованием 62-я армия удержала Сталинград в ходе уличных боёв. Позже — маршал Советского Союза.',
    photoUrl: '/images/commanders/chuykov.jpg'
  },
  {
    id: 'gorodovikov-budyonny',
    name: 'Будённый Семён Михайлович',
    role: 'Командующий кавалерией',
    cityId: 'moscow',
    biography: 'Командующий кавалерийскими частями в битве за Москву.',
    photoUrl: '/images/commanders/budyonny.jpg'
  },
  // ... для остальных городов
];

export const getCommandersByCity = (cityId) => commanders.filter(c => c.cityId === cityId);
