import { Note } from '../types';
import NoteCard from './NoteCard';

interface Props {
  notes: Note[];
  onRemove: (id: number) => void;
}

// Список заметок
function NotesList({ notes, onRemove }: Props) {
  if (notes.length === 0) {
    return <div className="status">Заметок пока нет</div>;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        // key — уникальный id заметки с сервера
        <NoteCard key={note.id} note={note} onRemove={onRemove} />
      ))}
    </div>
  );
}

export default NotesList;
