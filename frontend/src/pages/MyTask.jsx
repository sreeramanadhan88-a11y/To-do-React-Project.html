
import TaskList from "../components/TaskList";
import TaskEditForm from "../components/TaskEditForm";

function MyTasks({
  tasks,
  onDeleteTask,
  onCompleteTask,
  onEditTask,
  editingTask,
  onUpdateTask,
  onCancelEdit,
}) {
  return (
    <div>
      {/* <h1 className="text-2xl font-bold mb-6">
        My Tasks
      </h1> */}

      {editingTask && (
        <TaskEditForm
          editingTask={editingTask}
          onUpdateTask={onUpdateTask}
          onCancel={onCancelEdit}
        />
      )}

      <TaskList
        tasks={tasks}
        onDeleteTask={onDeleteTask}
        onCompleteTask={onCompleteTask}
        onEditTask={onEditTask}
      />
    </div>
  );
}

export default MyTasks;
