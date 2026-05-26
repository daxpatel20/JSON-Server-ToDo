import TodoItem from "./TodoItem";

const TodoList = ({ todos, deleteTodoHandler, toggleTodoHandler, editTodoHandler,
}) => {
  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodoHandler={deleteTodoHandler}
          toggleTodoHandler={toggleTodoHandler}
          editTodoHandler={editTodoHandler}
        />
      ))}
    </div>
  );
};

export default TodoList;