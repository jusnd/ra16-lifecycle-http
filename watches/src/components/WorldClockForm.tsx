import { useState } from 'react';

interface Props {
  onAdd: (name: string, timezone: number) => void;
}

// Форма добавления часов: название города и временная зона
function WorldClockForm({ onAdd }: Props) {
  const [name, setName] = useState('');
  const [timezone, setTimezone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // не перезагружаем страницу

    const tz = parseFloat(timezone);
    // Простая валидация: название не пустое, зона — число
    if (!name.trim() || Number.isNaN(tz)) {
      alert('Введите название города и корректную временную зону');
      return;
    }

    onAdd(name.trim(), tz);
    setName('');
    setTimezone('');
  };

  return (
    <form className="clock-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Название</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Москва"
        />
      </div>
      <div className="field">
        <label htmlFor="timezone">Временная зона</label>
        <input
          id="timezone"
          type="text"
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          placeholder="3"
        />
      </div>
      <button type="submit">Добавить</button>
    </form>
  );
}

export default WorldClockForm;
