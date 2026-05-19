import React, { useState, useEffect } from 'react';

interface WorldClockProps {
  id: string;
  name: string;
  timezoneOffset: number;
  onRemove: (id: string) => void;
}

interface Angles {
  hours: number;
  minutes: number;
  seconds: number;
}

export const WorldClock: React.FC<WorldClockProps> = ({ id, name, timezoneOffset, onRemove }) => {
  const [angles, setAngles] = useState<Angles>({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateAngles = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const cityTime = new Date(utc + timezoneOffset * 3600000);

      const h = cityTime.getHours();
      const m = cityTime.getMinutes();
      const s = cityTime.getSeconds();

      const secondsAngle = s * 6;
      const minutesAngle = m * 6 + s * 0.1;
      const hoursAngle = (h % 12) * 30 + m * 0.5;

      setAngles({ hours: hoursAngle, minutes: minutesAngle, seconds: secondsAngle });
    };

    updateAngles();
    const timerId = setInterval(updateAngles, 1000);

    return () => clearInterval(timerId);
  }, [timezoneOffset]);

  return (
    <div style={{ 
      position: 'relative', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      padding: '20px 15px 15px 15px', 
      border: '1px solid #eee', 
      borderRadius: '8px', 
      backgroundColor: '#fdfdfd', 
      marginBottom: '15px', 
      boxShadow: '0 2px 4px rgba(0,0,0,0.02)' 
    }}>
      {/* Кнопка удаления сверху справа от часов */}
      <button 
        onClick={() => onRemove(id)} 
        style={{ 
          position: 'absolute',
          top: '10px',
          right: '10px',
          backgroundColor: '#dc3545', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '4px', 
          width: '24px', 
          height: '24px', 
          cursor: 'pointer', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          fontSize: '12px', 
          padding: 0 
        }} 
        title="Удалить"
      >
        ✕
      </button>

      {/* Круглый стрелочный циферблат */}
      <div style={{ width: '80px', height: '80px', border: '3px solid #333', borderRadius: '50%', position: 'relative', backgroundColor: '#fff', marginBottom: '12px' }}>
        <div style={{ position: 'absolute', width: '6px', height: '6px', backgroundColor: '#333', borderRadius: '50%', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 10 }} />
        <div style={{ position: 'absolute', width: '4px', height: '22px', backgroundColor: '#333', borderRadius: '2px', top: '50%', left: '50%', transformOrigin: 'bottom center', transform: `translate(-50%, -100%) rotate(${angles.hours}deg)` }} />
        <div style={{ position: 'absolute', width: '3px', height: '32px', backgroundColor: '#666', borderRadius: '2px', top: '50%', left: '50%', transformOrigin: 'bottom center', transform: `translate(-50%, -100%) rotate(${angles.minutes}deg)` }} />
        <div style={{ position: 'absolute', width: '1.5px', height: '35px', backgroundColor: '#dc3545', top: '50%', left: '50%', transformOrigin: 'bottom center', transform: `translate(-50%, -100%) rotate(${angles.seconds}deg)` }} />
      </div>

      {/* Текстовая информация под часами */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#333' }}>{name}</div>
        <div style={{ fontSize: '12px', color: '#777', marginTop: '2px' }}>UTC {timezoneOffset >= 0 ? `+${timezoneOffset}` : timezoneOffset}</div>
      </div>
    </div>
  );
};