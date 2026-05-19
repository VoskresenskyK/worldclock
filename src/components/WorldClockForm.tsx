import React, { useState } from 'react';

interface ClockData {
  id: string;
  name: string;
  zone: number;
}

interface WorldClockFormProps {
  existingClocks: ClockData[];
  onAddClock: (name: string, zone: number) => void;
}

export const WorldClockForm: React.FC<WorldClockFormProps> = ({ existingClocks, onAddClock }) => {
  const [name, setName] = useState<string>('');
  const [zone, setZone] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const parsedZone = parseFloat(zone);

    if (!trimmedName) {
      setError('Введите название города');
      return;
    }

    const isDuplicate = existingClocks.some(
      (clock) => clock.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      setError(`Город "${trimmedName}" уже есть в списке`);
      return;
    }

    // Проверка: число должно быть целым и входить в диапазон от -12 до 14
    if (isNaN(parsedZone) || !Number.isInteger(parsedZone) || parsedZone < -12 || parsedZone > 14) {
      setError('Смещение UTC должно быть целым числом от -12 до +14');
      return;
    }

    onAddClock(trimmedName, parsedZone);
    setName('');
    setZone('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '25px' }}>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Название города"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', flex: 2 }}
        />
        <input
          type="number"
          step="1" // Запрещает переключение на дробные значения стрелочками интерфейса
          placeholder="UTC (-12 до 14)"
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', flex: 1 }}
        />
        <button type="submit" style={{ padding: '10px 16px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Добавить
        </button>
      </div>
      {error && <p style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px', marginBottom: 0, fontWeight: '500' }}>{error}</p>}
    </form>
  );
};