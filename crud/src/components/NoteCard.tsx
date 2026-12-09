import { Note } from '../types';

interface Props {
  note: Note;
  onRemove: (id: number) => void;
}

// Карточка одной заметки с кнопкой удаления
function NoteCard({ note, onRemove }: Props) {
  return (
    <div className="note-card">
      <button
        className="note-remove"
        onClick={() => onRemove(note.id)}
        title="Удалить заметку"
      >
        ✕
      </button>
      <div className="note-content">{note.content}</div>
    </div>
  );
}

export default NoteCard;
