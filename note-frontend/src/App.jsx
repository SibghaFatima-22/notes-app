import { useEffect, useState } from "react";
import api from "./api/axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState("all");

  // EDIT STATES
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");

  // ================= FETCH =================
  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ================= ADD =================
  const addNote = async (e) => {
    e.preventDefault();

    if (!title || !body) return;

    const res = await api.post("/notes", {
      title,
      body,
    });

    setNotes([res.data, ...notes]);

    setTitle("");
    setBody("");
  };

  // ================= DELETE =================
  const deleteNote = async (id) => {
    await api.delete(`/notes/${id}`);
    setNotes(notes.filter((n) => n._id !== id));
  };

  // ================= TOGGLE =================
  const toggleNote = async (id) => {
    const res = await api.put(`/notes/${id}/toggle`);

    setNotes(
      notes.map((n) => (n._id === id ? res.data : n))
    );
  };

  // ================= EDIT =================
  const startEdit = (note) => {
    setEditId(note._id);
    setEditTitle(note.title);
    setEditBody(note.body);
  };

  const updateNote = async (e) => {
    e.preventDefault();

    const res = await api.put(`/notes/${editId}`, {
      title: editTitle,
      body: editBody,
    });

    setNotes(
      notes.map((n) => (n._id === editId ? res.data : n))
    );

    setEditId(null);
    setEditTitle("");
    setEditBody("");
  };

  // ================= FILTER =================
  const filteredNotes = notes.filter((n) => {
    if (filter === "active") return !n.completed;
    if (filter === "completed") return n.completed;
    return true;
  });

  const remaining = notes.filter((n) => !n.completed).length;

  if (loading)
    return (
      <p className="text-white p-6 bg-slate-900">Loading...</p>
    );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-cyan-400">
        Notes App
      </h1>

      <p className="text-gray-400 mb-4">
        {remaining} tasks left
      </p>

      {/* FILTER BUTTONS */}
      <div className="flex gap-2 mb-5">

        <button
          onClick={() => setFilter("all")}
          className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600"
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          className="px-3 py-1 rounded bg-blue-800 hover:bg-blue-500"
        >
          Active
        </button>

        <button
          onClick={() => setFilter("completed")}
          className="px-3 py-1 rounded bg-green-800 hover:bg-green-500"
        >
          Completed
        </button>

      </div>

      {/* ADD FORM */}
      <form onSubmit={addNote} className="mb-6 space-y-3">

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full p-3 rounded bg-slate-800"
        />

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Body"
          className="w-full p-3 rounded bg-slate-800"
        />

        <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-2 rounded">
          Add Note
        </button>

      </form>

      {/* EDIT FORM */}
      {editId && (
        <form onSubmit={updateNote} className="mb-6 space-y-3">

          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full p-3 rounded bg-slate-800"
          />

          <textarea
            value={editBody}
            onChange={(e) => setEditBody(e.target.value)}
            className="w-full p-3 rounded bg-slate-800"
          />

          <button className="w-full bg-yellow-500 text-black font-bold py-2 rounded">
            Update Note
          </button>

        </form>
      )}

      {/* NOTES LIST */}
      {filteredNotes.length === 0 ? (
        <p className="text-gray-400">No notes yet!</p>
      ) : (
        filteredNotes.map((note) => (
         <div
  key={note._id}
  className="bg-slate-800 p-4 rounded mb-3 flex justify-between items-start"
>

  {/* LEFT SIDE (TEXT) */}
  <div className="pr-4 w-full">

    <h2 className={`text-lg font-bold ${note.completed ? "line-through text-gray-500" : ""}`}>
      {note.title}
    </h2>

    <p className="text-gray-300 mt-2">
      {note.body}
    </p>

  </div>

  {/* RIGHT SIDE (BUTTONS) */}
  <div className="flex flex-col gap-2 items-end">

    <button
      onClick={() => toggleNote(note._id)}
      className="px-3 py-1 rounded bg-green-800 hover:bg-green-700 w-20"
    >
      Toggle
    </button>

    <button
      onClick={() => startEdit(note)}
      className="px-3 py-1 rounded bg-blue-700 hover:bg-blue-600 w-20"
    >
      Edit
    </button>

    <button
      onClick={() => deleteNote(note._id)}
      className="px-3 py-1 rounded bg-red-700 hover:bg-red-500 w-20"
    >
      Delete
    </button>

  </div>

</div>
        ))
      )}

    </div>
  );
}

export default App;