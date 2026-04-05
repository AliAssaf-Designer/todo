import { useEffect } from "react";
import { useSelector } from "react-redux";
import { lazy, Suspense } from "react";

import { selectTheme } from "./features/theme/themeSelectors";
import Loader from "./shared/globalComponents/Loader";
import Counters from "./features/todos/components/Counters";
import { selectTodosStats } from "./features/todos/todoStatsSelectors";

const TodoForm = lazy(() => import("./features/todos/components/TodoForm"));
const FilterBar = lazy(() => import("./features/filter/components/filterBar"));
const Tasks = lazy(() => import("./features/todos/components/Tasks"));

function App() {
  const theme = useSelector(selectTheme);
  const { total, completed, active } = useSelector(selectTodosStats);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <TodoForm />
      <main className="app-container">
        <FilterBar />
        { total > 0 && <Counters total={total} completed={completed} active={active}/>}
        <Suspense fallback={<Loader />}>
          <Tasks />
        </Suspense>
      </main>
    </>
  );
}

export default App;