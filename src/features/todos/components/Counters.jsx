import { memo } from "react";

function Counters({ total, completed, active }) {
  return (
    <section className="tasks-count">
      <h2 className="tasks-count__title">Task List</h2>
      <article className="tasks-count__counters">
        <p className="tasks-count__count">Total Tasks: {total}</p>
        <p className="tasks-count__count">Completed Tasks: {completed}</p>
        <p className="tasks-count__count">Active Tasks: {active}</p>
      </article>
    </section>
  );
}

export default memo(Counters);
