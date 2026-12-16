import Todoitem from "./Todoitem";

const Todolist = ({ todos, deletetodo, toggletodo }) => {
  return (
    <ul aria-label="Tasks" className="space-y-3">
      {todos.map((todo, index) => (
        <Todoitem
          key={index}
          todo={todo}
          index={index}
          deletetodo={deletetodo}
          toggletodo={toggletodo}
        />
      ))}
    </ul>
  );
};

export default Todolist;
