import { formatDistanceToNow } from "date-fns";

function Task({ title, completed, created, onToggle, onDelete }) {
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

          <span className="created">
            {formatDistanceToNow(created, { addSuffix: true })}
          </span>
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
