import { lazy, memo, Suspense } from "react";
import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useUndoRedoHotkeys } from "../hooks/useUndoRedoHotkeys";

import { fetchTodos } from "../todosThunks";

import { selectFilteredTodos } from "../../filter/filterSelectors";
import { selectVisibleTodos } from "../todoSelectors";
import { selectTodosStats } from "../todoStatsSelectors";

import { deleteTodo, toggleTodo, editTodo } from "../todoSlice";
import Loader from "../../../shared/globalComponents/Loader";
import TodoList from "./TodoList";

const TodoProgress = lazy(
  () => import("../../../shared/components/ProgressBar"),
);
const Pagination = lazy(() => import("../../../shared/components/Pagination"));
const ToggleButtons = lazy(
  () => import("../../../shared/components/ToggleButtons"),
);
const TasksCharts = lazy(() => import("./TasksChart"));

function Tasks() {
  const dispatch = useDispatch();
  const { completed, active } = useSelector(selectTodosStats);
  const { todosStatus, error } = useSelector((state) => state.todos);
  const filteredTodos = useSelector(selectFilteredTodos);
  const visibleTodos = useSelector(selectVisibleTodos);
  const displayMode = useSelector((state) => state.scroll.displayMode);
  const pageSize = useSelector((state) => state.scroll.pageSize);

  const handleDelete = useCallback(
    (id) => dispatch(deleteTodo(id)),
    [dispatch],
  );

  const handleToggle = useCallback(
    (id) => dispatch(toggleTodo(id)),
    [dispatch],
  );

  const handleEdit = useCallback(
    (id, text) => dispatch(editTodo({ id, text })),
    [dispatch],
  );

  const infiniteScrollRef = useInfiniteScroll({
    dispatch,
    displayMode,
    visibleCount: visibleTodos.length,
    totalCount: filteredTodos.length,
  });
  useUndoRedoHotkeys();

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  if (todosStatus === "loading") {
    return <p>loading...</p>;
  }
  if (todosStatus === "failed") {
    return <p>Failed to load todos: {error}</p>;
  }

  return (
    <section className="tasks">
      {filteredTodos.length > 0 && 
      <Suspense fallback={<Loader />}>
        <ToggleButtons />
      </Suspense>}
      {visibleTodos.length === 0 && (
        <p className="tasks-empty-state">There is no tasks yet.</p>
      )}
      <TodoList
        tasks={visibleTodos}
        onDelete={handleDelete}
        onToggle={handleToggle}
        onEdit={handleEdit}
      />
      {displayMode === "pagination" && filteredTodos.length > pageSize && 
      <Suspense fallback={<Loader />}>
        <Pagination />
      </Suspense>}
      {displayMode === "infinite" && filteredTodos.length > 0 && (
        <div ref={infiniteScrollRef} style={{ height: "20px" }}></div>
      )}
      <section className="tasks-statistics">
        {completed > 0 && 
        <Suspense fallback={<Loader />}>
          <TodoProgress />
        </Suspense> }
        {visibleTodos.length > 0 && <Suspense fallback={<Loader />}>
          <TasksCharts completedCount={completed} activeCount={active} />
        </Suspense>}
      </section>
    </section>
  );
}

export default memo(Tasks);
