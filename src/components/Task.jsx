function Task({ title, completed, onToggle, onDelete }) {
  return (
    <li className={completed ? "completed" : ""}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={completed}
          onChange={onToggle}
        />

        <label>
          <span className="description">{title}</span>
        </label>

        <button className="icon icon-edit"></button>
        <button
          className="icon icon-destroy"
          onClick={onDelete}
          aria-label="Delete task"
        ></button>
      </div>
    </li>
  );
}

export default Task;
