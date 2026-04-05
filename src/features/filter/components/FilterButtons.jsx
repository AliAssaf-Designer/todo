import { useDispatch, useSelector } from "react-redux";
import { clearCompleted } from "../../todos/todoSlice";
import { setStatus } from "../filterSlice";
import Button from "../../../shared/globalComponents/Button";
import { useCallback } from "react";

function FilterButtons() {
  const dispatch = useDispatch();
  const status = useSelector((state) => state.filter.status);

  const handleStatus = useCallback(
    (status) => dispatch(setStatus(status)),
    [dispatch],
  );
  const handleClear = useCallback(() => dispatch(clearCompleted()), [dispatch]);

  return (
    <article className="filter-buttons">
      <Button
        type={"button"}
        className={"filter-buttons__btn " + (status === "all" ? "active" : "")}
        onClick={() => handleStatus("all")}
        ariaLabel={'All tasks'}
      >
        All
      </Button>

      <Button
        type={"button"}
        className={
          "filter-buttons__btn " + (status === "active" ? "active" : "")
        }
        onClick={() => handleStatus("active")}
        ariaLabel={'Active tasks'}
      >
        Active
      </Button>

      <Button
        type={"button"}
        className={
          "filter-buttons__btn " + (status === "completed" ? "active" : "")
        }
        onClick={() => handleStatus("completed")}
        ariaLabel={'Completed tasks'}
      >
        Completed
      </Button>

      <Button
        type={"button"}
        className="filter-buttons__btn danger"
        onClick={handleClear}
        ariaLabel={'Clear all completed tasks'}
      >
        Clear Completed
      </Button>
    </article>
  );
}

export default FilterButtons;
