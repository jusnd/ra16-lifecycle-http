import { useState } from 'react';

interface Props {
  onSubmit: (content: string) => Promise<void>;
}

// Форма добавления заметки
function NotesForm({ onSubmit }: Props) {
  const [content, setContent] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Валидация: запрещаем пустую заметку
    if (!content.trim()) {
      alert('Введите текст заметки');
      return;
    }

    await onSubmit(content.trim());
    setContent('');
  };

  return (
    <form className="notes-form" onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Введите текст заметки"
        rows={3}
      />
      <button type="submit">Добавить</button>
    </form>
  );
}

export default NotesForm;
