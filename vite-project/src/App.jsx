import { useState } from "react";
import Todoform from "./components/Todoform";
import Todolist from "./components/Todolist";

function App() {
  const [todos, setTodos] = useState([]);

  const addtodo = (newtask) => {
    setTodos((currentTodos) => [
      ...currentTodos,
      { text: newtask, completed: false },
    ]);
  };

  const deletetodo = (index) => {
    setTodos((currentTodos) =>
      currentTodos.filter((_, todoIndex) => todoIndex !== index),
    );
  };

  const toggletodo = (index) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo, todoIndex) =>
        todoIndex === index ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };
  
  return (
    <main className="app-background">
      <section className="w-full max-w-xl rounded-3xl bg-white p-5 shadow-2xl sm:p-8">
        <h1 className="mb-6 text-center text-3xl font-bold text-purple-700 sm:text-4xl">
          My Tasks
        </h1>

        <ul aria-label="Task flow" className="mb-6 flex justify-center gap-4 font-semibold text-gray-600 sm:gap-6">
          <li>Plan</li>
          <li>Focus</li>
          <li>Finish</li>
        </ul>

        <Todoform addtodo={addtodo} />

        <Todolist
          todos={todos}
          deletetodo={deletetodo}
          toggletodo={toggletodo}
        />
      </section>
    </main>
  );
}

export default App;
