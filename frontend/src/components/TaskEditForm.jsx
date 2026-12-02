
import { useState, useEffect } from "react";

function TaskEditForm({ editingTask, onUpdateTask, onCancel }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onUpdateTask({
      title: title,
      description: description,
      completed: editingTask.completed,
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-6">

      <h2 className="text-xl font-bold mb-4">
        Edit Task
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          className="w-full border p-3 rounded-lg"
          required
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Task description"
          className="w-full border p-3 rounded-lg"
        />

        <div className="flex gap-3">

          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Update Task
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 text-white px-4 py-2 rounded-lg"
          >
            Cancel
          </button>

        </div>

      </form>
    </div>
  );
}

export default TaskEditForm;
