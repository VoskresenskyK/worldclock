import React from 'react';
import { WorldClock } from './WorldClock.tsx';

interface ClockData {
  id: string;
  name: string;
  zone: number;
}

interface WorldClockListProps {
  clocks: ClockData[];
  onRemoveClock: (id: string) => void;
}

export const WorldClockList: React.FC<WorldClockListProps> = ({ clocks, onRemoveClock }) => {
  if (clocks.length === 0) {
    return <p style={{ textAlign: 'center', color: '#888' }}>Список часов пуст. Добавьте город.</p>;
  }

  return (
    <div style={{
      display: 'grid',
      /* Создает 3 колонки одинаковой ширины */
      gridTemplateColumns: 'repeat(3, 1fr)', 
      /* Отступы между карточками по горизонтали и вертикали */
      gap: '20px', 
      width: '100%',
      marginTop: '10px'
    }}>
      {clocks.map((clock) => (
        <WorldClock
          key={clock.id}
          id={clock.id}
          name={clock.name}
          timezoneOffset={clock.zone}
          onRemove={onRemoveClock}
        />
      ))}
    </div>
  );
};