import NewTaskForm from "./components/NewTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";

function App() {
  const tasks = [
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
  ];

  return (
    <section className="todoapp">
      <NewTaskForm />

      <section className="main">
        <TaskList tasks={tasks} />
      </section>

      <Footer />
    </section>
  );
}

export default App;
