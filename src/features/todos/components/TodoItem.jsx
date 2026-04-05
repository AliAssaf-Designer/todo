import { useCallback, useEffect, useRef, useState } from "react";
import { memo } from "react";
import Button from "../../../shared/globalComponents/Button";
import DeleteIcon from "../../../shared/icons/DeleteIcon";

const TaskItem = memo(function TaskItem({
  id,
  value,
  completed,
  onDelete,
  onToggle,
  onEdit,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(value);
  const inputRef = useRef(null);

  // فوكس تلقائي عند الدخول لوضع التعديل
  useEffect(() => {
    if (isEditing) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSubmit = () => {
    onEdit(id, editText);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
    if (e.key === "Escape") {
      setEditText(value);
      setIsEditing(false);
    }
  };

  const handleIsEditing = () => setIsEditing(true);
  const handleToggle = useCallback(() => onToggle(id), [id, onToggle]);
  const handleDelete = useCallback(() => onDelete(id), [id, onDelete]);
  const handleEditText = (e) => {
    const value = e.target.value;
    setEditText(value);
  };

  return (
    <li
      className={`tasks-list__item ${
        completed ? "tasks-list__item--completed" : ""
      }`}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          value={editText}
          onChange={handleEditText}
          onBlur={handleSubmit}
          onKeyDown={handleKeyDown}
          className="tasks-list__edit-input"
          aria-label="edit task"
        />
      ) : (
        <h3 className="tasks-list__text" onDoubleClick={handleIsEditing}>
          {value}
        </h3>
      )}
      <div className="tasks-list__actions">
        {!completed && (
          <Button
            type={"button"}
            className={"tasks-list__done-button"}
            onClick={handleToggle}
          >
            Mark as done
          </Button>
        )}
        {completed && (
          <label className="tasks-list__checkbox">
            <input
              type="checkbox"
              checked={completed}
              onChange={handleToggle}
              aria-label="Mark todo as active"
            />
            <span className="checkmark"></span>
          </label>
        )}
        <Button
          type={"button"}
          className={"tasks-list__delete"}
          onClick={handleDelete}
          ariaLabel={'Delete task'}
        >
          <DeleteIcon />
        </Button>
      </div>
    </li>
  );
});

export default TaskItem;
