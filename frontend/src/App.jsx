
import { useState, useEffect } from "react";
import api from "./api/axiosConfig";

import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskEditForm from "./components/TaskEditForm";
import TaskList from "./components/TaskList";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import MyTasks from "./pages/MyTask";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  // GET: Fetch tasks
  useEffect(() => {
    api.get("tasks/")
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
      });
  }, []);

  // POST: Add task
  const handleAddTask = (newTask) => {
    api.post("tasks/", newTask)
      .then((response) => {
        setTasks((previousTasks) => [
          ...previousTasks,
          response.data,
        ]);
      })
      .catch((error) => {
        console.error("Error adding tasks:", error);
      });
  };

  // DELETE: Delete task
  const handleDeleteTask = (taskId) => {
    api.delete(`tasks/${taskId}/`)
      .then(() => {
        setTasks((previousTasks) =>
          previousTasks.filter((task) => task.id !== taskId)
        );
      })
      .catch((error) => {
        console.error("Error deleting task:", error);
      });
  };

  // PATCH: Mark completed
  const handleCompleteTask = (taskId) => {
    api.patch(`tasks/${taskId}/`, {
      completed: true,
    })
      .then((response) => {
        setTasks((previousTasks) =>
          previousTasks.map((task) =>
            task.id === taskId ? response.data : task
          )
        );
      })
      .catch((error) => {
        console.error("Error updating task:", error);
      });
  };

  // Select task for editing
  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  // PUT: Update task
  const handleUpdateTask = (updatedData) => {
    api.put(`tasks/${editingTask.id}/`, updatedData)
      .then((response) => {
        setTasks((previousTasks) =>
          previousTasks.map((task) =>
            task.id === editingTask.id ? response.data : task
          )
        );

        setEditingTask(null);
      })
      .catch((error) => {
        console.error("Error updating task:", error);
      });
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-3xl mx-auto p-6">

        <Routes>
          <Route
            path="/"
            element={
              <Home
                tasks={tasks}
                onAddTask={handleAddTask}
              />
            }
          />

          <Route
  path="/tasks"
  element={
    <MyTasks
      tasks={tasks}
      onDeleteTask={handleDeleteTask}
      onCompleteTask={handleCompleteTask}
      onEditTask={handleEditTask}
      editingTask={editingTask}
      onUpdateTask={handleUpdateTask}
      onCancelEdit={() => setEditingTask(null)}
    />
  }
/>

        </Routes>

      </div>

    </div>
  );
}

export default App;
