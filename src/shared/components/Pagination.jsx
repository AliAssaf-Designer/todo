import { useDispatch, useSelector } from "react-redux";
import { setPage } from "../../features/scroll/scrollSlice";
import { selectFilteredTodos } from "../../features/filter/filterSelectors";
import Button from "../globalComponents/Button";
import { useCallback, useMemo } from "react";

function Pagination() {
  const dispatch = useDispatch();
  const filteredTodos = useSelector(selectFilteredTodos);
  const page = useSelector((state) => state.scroll.page);
  const pageSize = useSelector((state) => state.scroll.pageSize);
  const totalPages = Math.ceil(filteredTodos.length / pageSize);
  const paginationBtns = useMemo(
    () => Array.from({ length: Math.ceil(filteredTodos.length / pageSize) }),
    [filteredTodos, pageSize],
  );

  const handlePaginationPage = useCallback(
    (currentPage) => {
      if (currentPage < 1 || currentPage > totalPages) return;
      dispatch(setPage(currentPage));
    },
    [dispatch, totalPages],
  );

  return (
    <section className="tasks-pagination">
      <Button
        type={"button"}
        className={
          "tasks-pagination__btn active " + (page === 1 ? "disabled" : "")
        }
        onClick={() => handlePaginationPage(page - 1)}
        disabled={page === 1}
      >
        Previous
      </Button>
      {paginationBtns.map((_, index) => (
        <Button
          type={"button"}
          key={index}
          className={
            "tasks-pagination__btn " + (page === index + 1 ? "active" : "")
          }
          onClick={() => handlePaginationPage(index + 1)}
          ariaLabel={'current task page'}
        >
          {index + 1}
        </Button>
      ))}
      <Button
        type={"button"}
        disabled={page >= totalPages}
        className={
          "tasks-pagination__btn active " +
          (page >= totalPages ? "disabled" : "")
        }
        onClick={() => handlePaginationPage(page + 1)}
      >
        Next
      </Button>
    </section>
  );
}

export default Pagination;
