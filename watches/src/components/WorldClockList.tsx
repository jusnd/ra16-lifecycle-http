import { ClockData } from '../types';
import WorldClock from './WorldClock';

interface Props {
  clocks: ClockData[];
  onRemove: (id: number) => void;
}

// Список всех добавленных часов
function WorldClockList({ clocks, onRemove }: Props) {
  return (
    <div className="clock-list">
      {clocks.map((clock) => (
        // key обязателен: React так отслеживает элементы списка
        <WorldClock key={clock.id} clock={clock} onRemove={onRemove} />
      ))}
    </div>
  );
}

export default WorldClockList;
