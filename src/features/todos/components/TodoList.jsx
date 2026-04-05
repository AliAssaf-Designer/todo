import { memo } from "react";
import { lazy } from "react";

const TaskItem = lazy(() => import("./TodoItem"));

const TaskList = memo(function TaskList({
  tasks = [],
  onDelete,
  onToggle,
  onEdit,
}) {
  if (!tasks.length) return <ul className="tasks-list"></ul>;

  return (
    <>
      <ul className="tasks-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            id={task.id}
            value={task.text}
            completed={task.completed}
            onDelete={onDelete}
            onToggle={onToggle}
            onEdit={onEdit}
          />
        ))}
      </ul>
    </>
  );
});

export default memo(TaskList);
