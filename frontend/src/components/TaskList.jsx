
function TaskList({
  tasks,
  onDeleteTask,
  onCompleteTask,
  onEditTask,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition"
        >

          {/* Card Header */}
          <div className="flex justify-between items-start mb-4">

            <h2 className="text-lg font-bold text-gray-800">
              {task.title}
            </h2>

            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                task.completed
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>

          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm mb-6">
            {task.description || "No description available"}
          </p>

          {/* Buttons */}
          <div className="flex gap-3 border-t pt-4">

            {!task.completed && (
              <button
                onClick={() => onCompleteTask(task.id)}
                className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700"
              >
                Complete
              </button>
            )}

            <button
              onClick={() => onEditTask(task)}
              className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700"
            >
              Edit
            </button>

            <button
              onClick={() => onDeleteTask(task.id)}
              className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600"
            >
              Delete
            </button>

          </div>

        </div>
      ))}

    </div>
  );
}

export default TaskList;
