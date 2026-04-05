import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../filterSlice";

function SearchInput() {
  const dispatch = useDispatch();
  const search = useSelector((state) => state.filter.search);
  const handleSearch = (e) => dispatch(setSearch(e.target.value));

  return (
    <input
      type="text"
      placeholder="Filter tasks"
      className="taskFilter-input"
      id="filterTasks"
      value={search}
      onChange={handleSearch}
      aria-label="filter tasks"
    />
  );
}

export default SearchInput;
