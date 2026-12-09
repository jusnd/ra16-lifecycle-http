import { useEffect, useState } from 'react';
import { ClockData } from '../types';

interface Props {
  clock: ClockData;
  onRemove: (id: number) => void;
}

// Вычисляем время в указанной зоне по UTC-смещению
function getTimeInZone(timezone: number): Date {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + timezone * 3600000);
}

// Один экземпляр часов: стрелочный циферблат, обновляется каждую секунду
function WorldClock({ clock, onRemove }: Props) {
  const [time, setTime] = useState<Date>(() => getTimeInZone(clock.timezone));

  useEffect(() => {
    // Запускаем таймер при монтировании компонента
    const timerId = setInterval(() => {
      setTime(getTimeInZone(clock.timezone));
    }, 1000);

    // ОБЯЗАТЕЛЬНО очищаем таймер при размонтировании,
    // иначе будет утечка памяти
    return () => clearInterval(timerId);
  }, [clock.timezone]);

  // Углы стрелок в градусах
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hourDeg = ((hours % 12) + minutes / 60) * 30; // 360 / 12 = 30
  const minuteDeg = (minutes + seconds / 60) * 6;      // 360 / 60 = 6
  const secondDeg = seconds * 6;

  return (
    <div className="clock">
      <button
        className="clock-remove"
        onClick={() => onRemove(clock.id)}
        title="Удалить часы"
      >
        ✕
      </button>
      <div className="clock-face">
        <div
          className="hand hour-hand"
          style={{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }}
        />
        <div
          className="hand minute-hand"
          style={{ transform: `translateX(-50%) rotate(${minuteDeg}deg)` }}
        />
        <div
          className="hand second-hand"
          style={{ transform: `translateX(-50%) rotate(${secondDeg}deg)` }}
        />
        <div className="center-dot" />
      </div>
      <div className="clock-name">{clock.name}</div>
      <div className="clock-digital">
        {time.toLocaleTimeString('ru-RU', { hour12: false })}
      </div>
    </div>
  );
}

export default WorldClock;
