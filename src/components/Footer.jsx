import TasksFilter from "./TasksFilter";

function Footer({
  activeTasks = 0,
  filter = "all",
  onFilterChange,
  onClearCompleted,
}) {
  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeTasks}</strong> items left
      </span>

      <TasksFilter filter={filter} onFilterChange={onFilterChange} />

      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}

export default Footer;
