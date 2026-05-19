import React, { useState } from 'react';
import { WorldClockForm } from './components/WorldClockForm.tsx';
import { WorldClockList } from './components/WorldClockList.tsx';

interface ClockData {
  id: string;
  name: string;
  zone: number;
}

const App: React.FC = () => {
  const [clocks, setClocks] = useState<ClockData[]>([
    { id: '1', name: 'Москва', zone: 3 },
    { id: '2', name: 'Лондон', zone: 1 },
    { id: '3', name: 'Нью-Йорк', zone: -5 }
  ]);

  const handleAddClock = (name: string, zone: number) => {
    const newClock: ClockData = {
      id: Date.now().toString(),
      name,
      zone
    };
    setClocks([...clocks, newClock]);
  };

  const handleRemoveClock = (id: string) => {
    setClocks(clocks.filter((clock) => clock.id !== id));
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginTop: 0, marginBottom: '20px' }}>Мировые часы</h1>
      {/* Передаем текущие часы для проверки на дубликаты */}
      <WorldClockForm existingClocks={clocks} onAddClock={handleAddClock} />
      <WorldClockList clocks={clocks} onRemoveClock={handleRemoveClock} />
    </div>
  );
};

export default App;