import TasksFilter from "./TasksFilter";

function Footer() {
  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>3</strong> items left
      </span>

      <TasksFilter />

      <button className="clear-completed">
        Clear completed
      </button>
    </footer>
  );
}

export default Footer;