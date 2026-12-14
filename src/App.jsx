import { useState, useEffect } from "react";
import NewTaskForm from "./components/NewTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", [
    {
      id: 1,
      title: "Learn React",
      completed: true,
      created: new Date(),
    },
    {
      id: 2,
      title: "Practice JavaScript",
      completed: false,
      created: new Date(),
    },
    {
      id: 3,
      title: "Build Todo App",
      completed: false,
      created: new Date(),
    },
  ]);

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (localStorage.getItem("tasks")) {
      return;
    }

    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((data) => {
        setTasks(
          data.map((task) => ({
            ...task,
            created: new Date(),
          })),
        );
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
      });
  }, [setTasks]);

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
      created: new Date(),
    };

    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;

    return true;
  });

  const activeTasks = tasks.filter((task) => !task.completed).length;

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id, newTitle) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task,
      ),
    );
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  return (
    <section className="todoapp">
      <NewTaskForm onAddTask={addTask} />

      <section className="main">
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </section>

      <Footer
        activeTasks={activeTasks}
        filter={filter}
        onFilterChange={setFilter}
        onClearCompleted={clearCompleted}
      />
    </section>
  );
}

export default App;
