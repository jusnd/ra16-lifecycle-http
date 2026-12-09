import { useEffect, useState, useCallback } from 'react';
import { Note } from './types';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';
import './App.css';

const API_URL = 'http://localhost:7070/notes';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Загрузка списка заметок с сервера (GET)
  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }
      const data: Note[] = await response.json();
      setNotes(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Неизвестная ошибка');
    } finally {
      setLoading(false);
    }
  }, []);

  // Первоначальная загрузка при монтировании компонента
  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  // Добавление заметки: POST + повторный GET
  const addNote = async (content: string) => {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 0, content }),
    });
    await loadNotes();
  };

  // Удаление заметки: DELETE + повторный GET
  const removeNote = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    await loadNotes();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Заметки</h1>
        <button className="refresh-btn" onClick={loadNotes} title="Обновить">
          ⟳
        </button>
      </header>
      <NotesForm onSubmit={addNote} />
      {loading && <div className="status">Загрузка...</div>}
      {error && <div className="status error">Ошибка: {error}</div>}
      <NotesList notes={notes} onRemove={removeNote} />
    </div>
  );
}

export default App;
