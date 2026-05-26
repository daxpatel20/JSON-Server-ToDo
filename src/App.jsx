import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import { fetchTodos, addTodo, deleteTodo, toggleTodo, editTodo, }
  from "./features/todos/todoSlice";

const App = () => {
  const dispatch = useDispatch();
  const { todos } = useSelector((state) => state.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-white flex justify-center py-12 px-4">
      <div className="w-full max-w-2xl">


        <div className="mb-8 text-center">
          <h1 className="text-4xl text-white font-bold tracking-tight">
            Todo App
          </h1>
        </div>

        <div className="bg-white/10 backdrop-blur-x4 border border-gray-200/60 rounded-3xl shadow-xl p-6 transition-all">

          <TodoForm addTodoHandler={(title) => dispatch(addTodo(title))} />

          {todos.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-sm">
              No tasks yet — add your first task 🚀
            </div>
          ) : (
            <TodoList
              todos={todos}
              deleteTodoHandler={(id) => dispatch(deleteTodo(id))}
              toggleTodoHandler={(todo) => dispatch(toggleTodo(todo))}
              editTodoHandler={(data) => dispatch(editTodo(data))}
            />
          )}

        </div>
      </div>
    </div>
  );
};

export default App;