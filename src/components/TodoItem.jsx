import { useState } from "react";

const TodoItem = ({ todo, deleteTodoHandler, toggleTodoHandler, editTodoHandler,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState(todo.title);

    const handleSave = () => {
        if (!text.trim()) return;

        editTodoHandler({
            id: todo.id,
            title: text,
            completed: todo.completed,
        });

        setIsEditing(false);
    };

    const handleCancel = () => {
        setText(todo.title);
        setIsEditing(false);
    };

    return (
        <div className="flex items-center justify-between gap-3 p-4 mb-3  rounded-2xl border border-gray-100 bg-black   shadow-sm hover:shadow-md hover:-translate-y-[1px]   transition-all duration-200">

            <div className="flex items-center gap-3 flex-1 ">

                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodoHandler(todo)}
                    className="w-5 h-5 bg-indigo-500 border-indigo-500 cursor-pointer"
                />

                {isEditing ? (
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="flex-1 px-3 text-white py-2 text-sm border border-gray-300 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                ) : (
                    <span
                        className={`text-sm text-white flex-1 transition ${todo.completed
                            ? "line-through text-gray-400"
                            : "text-gray-800 font-medium"
                            }`}
                    >
                        {todo.title}
                    </span>
                )}
            </div>


            <div className="flex items-center gap-2">

                {isEditing ? (
                    <>
                        <button
                            onClick={handleSave}
                            className="text-xs px-3 py-1.5 rounded-full
              bg-green-50 text-green-600 hover:bg-green-100 transition"
                        >
                            Save
                        </button>

                        <button
                            onClick={handleCancel}
                            className="text-xs px-3 py-1.5 rounded-full
              bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="text-xs px-3 py-1.5 rounded-full
              bg-indigo-50 text-indigo-0 hover:bg-indigo-100 transition"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => deleteTodoHandler(todo.id)}
                            className="text-xs px-3 py-1.5 rounded-full
              bg-red-50 text-red-500 hover:bg-red-100 transition"
                        >
                            Delete
                        </button>
                    </>
                )}

            </div>
        </div>
    );
};

export default TodoItem;