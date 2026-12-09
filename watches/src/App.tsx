import { useState } from 'react';
import { ClockData } from './types';
import WorldClockForm from './components/WorldClockForm';
import WorldClockList from './components/WorldClockList';
import './App.css';

function App() {
  // Список добавленных часов хранится в состоянии приложения
  const [clocks, setClocks] = useState<ClockData[]>([]);

  // Добавление часов: получаем данные из формы и кладём в список
  const handleAdd = (name: string, timezone: number) => {
    const clock: ClockData = {
      id: Date.now() + Math.random(), // простой уникальный id
      name,
      timezone,
    };
    setClocks((prev) => [...prev, clock]);
  };

  // Удаление часов: фильтруем список по id
  const handleRemove = (id: number) => {
    setClocks((prev) => prev.filter((clock) => clock.id !== id));
  };

  return (
    <div className="app">
      <h1>Мировые часы</h1>
      <WorldClockForm onAdd={handleAdd} />
      <WorldClockList clocks={clocks} onRemove={handleRemove} />
    </div>
  );
}

export default App;
