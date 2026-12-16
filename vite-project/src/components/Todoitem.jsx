function Todoitem({ todo, index, deletetodo, toggletodo }) {
  return (
    <li className="flex min-w-0 items-start gap-3 rounded-xl border border-purple-100 bg-purple-50 p-3 shadow-sm transition-shadow hover:shadow-md sm:items-center sm:gap-4 sm:p-4">
      <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 sm:gap-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggletodo(index)}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-purple-600 sm:mt-0"
        />

        <span
          className={`min-w-0 flex-1 break-words text-base leading-6 sm:text-lg ${
            todo.completed
              ? "text-gray-400 line-through"
              : "font-medium text-gray-700"
          }`}
        >
          {todo.text}
        </span>
      </label>

      <button
        type="button"
        onClick={() => deletetodo(index)}
        aria-label={`Delete ${todo.text}`}
        className="min-h-11 shrink-0 rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200 sm:px-4"
      >
        Delete
      </button>
    </li>
  );
}

export default Todoitem;
