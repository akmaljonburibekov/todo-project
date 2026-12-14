import Task from "./Task";

function TaskList({ tasks = [], onToggle, onDelete, onEdit }) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          title={task.title}
          completed={task.completed}
          created={task.created}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
          onEdit={(newTitle) => onEdit(task.id, newTitle)}
        />
      ))}
    </ul>
  );
}

export default TaskList;
