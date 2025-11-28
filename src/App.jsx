import React, { useState, useEffect } from "react";

// Simple Student Notes App with CRUD using localStorage
// Drop this component into App.jsx in a Vite or CRA React project.

export default function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load notes from localStorage on first render
  useEffect(() => {
    const savedNotes = localStorage.getItem("student-notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("student-notes", JSON.stringify(notes));
  }, [notes]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!currentNote.trim()) return; // ignore empty

    if (editingId) {
      // Update existing note
      const updatedNotes = notes.map((note) =>
        note.id === editingId ? { ...note, text: currentNote } : note
      );
      setNotes(updatedNotes);
      setEditingId(null);
    } else {
      // Add new note
      const newNote = {
        id: Date.now(),
        text: currentNote,
        createdAt: new Date().toLocaleString(),
      };
      setNotes([newNote, ...notes]);
    }

    setCurrentNote("");
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setCurrentNote(note.text);
  };

  const handleDelete = (id) => {
    const filtered = notes.filter((note) => note.id !== id);
    setNotes(filtered);
    if (editingId === id) {
      setEditingId(null);
      setCurrentNote("");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setCurrentNote("");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center">Student Notes App</h1>
        <p className="text-sm text-slate-600 text-center">
          Add, edit, and delete your notes. Notes are saved in your browser.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            className="w-full border rounded-xl p-3 text-sm outline-none focus:ring focus:ring-slate-300 resize-none"
            rows={4}
            placeholder="Type your note here..."
            value={currentNote}
            onChange={(e) => setCurrentNote(e.target.value)}
          />

          <div className="flex gap-2 justify-end">
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="px-4 py-2 rounded-xl border text-sm"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-sm font-medium bg-slate-800 text-white disabled:opacity-50"
              disabled={!currentNote.trim()}
            >
              {editingId ? "Update Note" : "Add Note"}
            </button>
          </div>
        </form>

        {/* Notes List */}
        <div className="space-y-2">
          <h2 className="font-semibold text-slate-800">Your Notes</h2>
          {notes.length === 0 ? (
            <p className="text-sm text-slate-500">No notes yet. Add one above!</p>
          ) : (
            <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {notes.map((note) => (
                <li
                  key={note.id}
                  className="border rounded-xl p-3 text-sm flex flex-col gap-2"
                >
                  <div className="whitespace-pre-wrap break-words">{note.text}</div>
                  <div className="flex justify-between items-center text-xs text-slate-500">
                    <span>{note.createdAt}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(note)}
                        className="px-2 py-1 border rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(note.id)}
                        className="px-2 py-1 border rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
