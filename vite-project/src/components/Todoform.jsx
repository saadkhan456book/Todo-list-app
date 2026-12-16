import { useState } from "react";

function Todoform({ addtodo }) {
  const [task, setTask] = useState("");

  const handleAdd = (event) => {
    event.preventDefault();
    const trimmedTask = task.trim();
    if (!trimmedTask) return;

    addtodo(trimmedTask);
    setTask("");
  };

  return (
    <form
      onSubmit={handleAdd}
      className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto]"
    >
      <label htmlFor="new-task" className="sr-only">
        New task
      </label>
      <input
        id="new-task"
        type="text"
        value={task}
        onChange={(event) => setTask(event.target.value)}
        placeholder="What do you need to do?"
        className="w-full min-w-0 rounded-xl border-2 border-purple-200 bg-purple-50 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-100 sm:px-5"
      />

      <button
        type="submit"
        className="min-h-12 w-full rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-purple-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 sm:w-auto sm:px-6"
      >
        Add Task
      </button>
    </form>
  );
}

export default Todoform;
