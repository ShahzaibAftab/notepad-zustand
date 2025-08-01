import React, { useState } from 'react';
import { create } from 'zustand';

const useStore = create((set) => ({
  notes: ['dummy note'],
  addNote: (note) => set((state) => ({ notes: [...state.notes, note] })),
  editNote: (index, updatedNote) => set((state) => {
    const notes = [...state.notes];
    if (index >= 0 && index < notes.length) {
      notes[index] = updatedNote;
    }
    return { notes };
  }),
  deleteNote: (index) => set((state) => {
    const notes = [...state.notes];
    if (index >= 0 && index < notes.length) {
      notes.splice(index, 1);
    }
    return { notes };
  }),
}));

const App = () => {
  const notes = useStore((state) => state.notes);
  const addNote = useStore((state) => state.addNote);
  const deleteNote = useStore((state) => state.deleteNote);
  const editNote = useStore((state) => state.editNote);

  const [inputValue, setInputValue] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editInput, setEditInput] = useState('');

  const handleAdd = () => {
    if (inputValue.trim() !== '') {
      addNote(inputValue.trim());
      setInputValue('');
    }
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditInput(notes[index]);
  };

  const handleSaveEdit = () => {
    if (editInput.trim() !== null && editIndex !== null) {
      editNote(editIndex, editInput.trim());
      setEditIndex(null);
      setEditInput('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <input
        type="text"
        placeholder='Enter your note'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleAdd}>Submit</button>

      <ol>
        {notes.map((note, index) => (
          <li key={index}>
            {note}
            <button onClick={() => deleteNote(index)}>Delete</button>
            <button onClick={() => handleEdit(index)}>Edit</button>
            {editIndex === index && (
              <div>
                <input
                  type="text"
                  value={editInput}
                  onChange={(e) => setEditInput(e.target.value)}
                />
                <button onClick={handleSaveEdit}>Save</button>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default App;