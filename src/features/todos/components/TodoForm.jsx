import { useState } from "react";
import { addTodoAsync } from "../todosThunks";
import { useDispatch } from "react-redux";
import ThemeToggle from "../../theme/components/ThemeToggle";
import Button from "../../../shared/globalComponents/Button";
import AddIcon from "../../../shared/icons/AddIcon";

function TodoForm() {
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState("");

  const handleDisplayValue = (event) => {
    event.preventDefault();

    const text = inputValue.toString().trim();
    if (text === "") return;
    const MIN_TASK_LENGTH = 2;
    if (text.length < MIN_TASK_LENGTH) return;

    dispatch(addTodoAsync(text));
    setInputValue("");
  };

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  return (
    <header>
      <nav className="navbar">
        <form className="navbar-form" onSubmit={handleDisplayValue}>
          <input
            type="text"
            placeholder="Add a new task"
            className="navbar-form__input"
            id="inputTask"
            value={inputValue}
            onChange={handleInputChange}
            aria-label="add task"
          />
          <Button
            type={"submit"}
            className={"navbar-form__button"}
            ariaLabel={'Add task'}
          >
            <AddIcon />
          </Button>
          <ThemeToggle />
        </form>
      </nav>
    </header>
  );
}

export default TodoForm;
