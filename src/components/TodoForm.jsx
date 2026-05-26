import { useState } from "react";

const TodoForm = ({ addTodoHandler }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTodoHandler(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6 ">

      <input
        type="text"
        placeholder="Write a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 px-4 py-3 text-sm rounded-xl
        bg-gray-50 border border-gray-200 
        focus:outline-none focus:ring-2 focus:ring-indigo-400
        focus:bg-white transition"
      />

      <button
        className="px-5 py-3 rounded-xl text-sm font-medium
        bg-gradient-to-r from-black-700 to-purple-500
        text-white font-bold text-5xl shadow-md hover:shadow-lg
        hover:scale-[1.02] transition"
      >
        Add +
      </button>

    </form>
  );
};

export default TodoForm;