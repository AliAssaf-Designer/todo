import FilterButtons from "./FilterButtons";
import SearchInput from "./SearchInput";

function FilterBar() {
  return (
    <section className="taskFilter">
      <SearchInput />
      <FilterButtons />
    </section>
  );
}

export default FilterBar;
