
import TaskForm from "../components/TaskForm";

function Home({ onAddTask }) {
  return (
    <div>
      {/* <h1 className="text-2xl font-bold">
        Welcome to My To-Do App
      </h1> */}
{/* 
      <p className="mt-2 text-gray-600 mb-6">
        Manage your daily tasks easily.
      </p> */}

      <TaskForm onAddTask={onAddTask} />
    </div>
  );
}

export default Home;
