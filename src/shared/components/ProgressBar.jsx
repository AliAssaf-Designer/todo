import { memo } from "react";
import { useSelector } from "react-redux";
import { selectTodosStats } from "../../features/todos/todoStatsSelectors";

const TodoProgress = memo(function TodoProgress() {
  const { progress, completed, total } = useSelector(selectTodosStats);
  const progressFill = { width: `${progress}%` };

  return (
    <section className="progress-wrapper">
      <header className="progress-header">
        <span>Progress</span>
        <span>{progress}%</span>
      </header>
      <div className="progress-bar">
        <div className="progress-bar__fill" style={progressFill}></div>
        <p className="progress-bar__info">
          {completed} / {total} completed
        </p>
      </div>
    </section>
  );
});

export default TodoProgress;
