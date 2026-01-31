import { useEffect, useState } from "react";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load notes from memory (no localStorage in artifacts)
  useEffect(() => {
    // Initial empty state
  }, []);

  const handleAddOrUpdate = () => {
    if (!text.trim()) return;

    if (editingId) {
      setNotes(
        notes.map(note =>
          note.id === editingId ? { ...note, text } : note
        )
      );
      setEditingId(null);
    } else {
      setNotes([...notes, { id: Date.now(), text }]);
    }

    setText("");
  };

  const handleEdit = (note) => {
    setText(note.text);
    setEditingId(note.id);
  };

  const handleDelete = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-start pt-6">
      <div className="w-[520px] bg-black border border-orange-500 rounded-xl shadow-xl p-6">

        <h2 className="text-xl font-bold text-white">Creative Notes CRUD</h2>
        <p className="text-sm text-orange-400 mt-1">Dark theme · In-memory storage</p>

        {/* CREATE NOTE */}
        <div className="mt-6 border border-dashed border-orange-500 rounded-lg p-4">
          <p className="text-xs font-semibold tracking-widest text-orange-500 mb-3">CREATE NOTE</p>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter a note"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 bg-black text-white border border-orange-500 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-orange-400"
            />

            <button
              onClick={handleAddOrUpdate}
              className="bg-black text-white border border-orange-500 px-4 py-2 rounded-lg hover:bg-orange-500 hover:text-black transition"
            >
              {editingId ? "Update" : "Add"}
            </button>
          </div>
        </div>

        {/* NOTES */}
        <div className="mt-6 border border-dashed border-orange-500 rounded-lg p-4">
          <p className="text-xs font-semibold tracking-widest text-orange-500 mb-3">NOTES</p>

          {notes.length === 0 ? (
            <div className="border border-orange-500 text-orange-400 text-center py-4 rounded-lg">
              No notes yet.
            </div>
          ) : (
            <ul className="space-y-2">
              {notes.map(note => (
                <li
                  key={note.id}
                  className="border border-orange-500 rounded-lg px-3 py-2 flex justify-between items-center"
                >
                  <span className="text-sm text-white">{note.text}</span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(note)}
                      className="text-xs border border-orange-500 text-orange-400 px-2 py-1 rounded-md hover:bg-orange-500 hover:text-black transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(note.id)}
                      className="text-xs border border-orange-500 text-orange-400 px-2 py-1 rounded-md hover:bg-orange-600 hover:text-black transition"
                    >
                      Delete
                    </button>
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