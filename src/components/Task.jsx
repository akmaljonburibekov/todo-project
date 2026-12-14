import { useState } from "react";
import { formatDistanceToNow } from "date-fns";

function Task({
  title = "",
  completed = false,
  created = null,
  onToggle,
  onDelete,
  onEdit,
}) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(title);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editText.trim()) {
      onEdit(editText.trim());
      setEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(title);
    setEditing(false);
  };

  return (
    <li
      className={`${completed ? "completed" : ""} ${editing ? "editing" : ""}`}
    >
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
            {created && !isNaN(new Date(created).getTime())
              ? formatDistanceToNow(new Date(created), {
                  addSuffix: true,
                  includeSeconds: true,
                })
              : ""}
          </span>
        </label>

        <button
          className="icon icon-edit"
          onClick={() => setEditing(true)}
          aria-label="Edit task"
        ></button>

        <button
          className="icon icon-destroy"
          onClick={onDelete}
          aria-label="Delete task"
        ></button>
      </div>

      {editing && (
        <form onSubmit={handleSubmit}>
          <input
            className="edit"
            autoFocus
            value={editText}
            onChange={(event) => setEditText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                handleCancel();
              }
            }}
          />
        </form>
      )}
    </li>
  );
}

export default Task;
