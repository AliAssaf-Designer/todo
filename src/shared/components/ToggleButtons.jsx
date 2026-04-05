import { useDispatch, useSelector } from "react-redux";
import { setDisplayMode } from "../../features/scroll/scrollSlice";
import Button from "../globalComponents/Button";
import { useCallback } from "react";

function ToggleButtons() {
  const dispatch = useDispatch();
  const displayMode = useSelector((state) => state.scroll.displayMode);

  const handleDisplayMode = useCallback(
    (mode) => {
      dispatch(setDisplayMode(mode));
    },
    [dispatch],
  );

  return (
    <section className="displayMode">
      <Button
        type={"button"}
        className={
          "displayMode-btn " + (displayMode === "pagination" ? "active" : "")
        }
        onClick={() => handleDisplayMode("pagination")}
      >
        pagination
      </Button>
      <Button
        type={"button"}
        className={
          "displayMode-btn " + (displayMode === "infinite" ? "active" : "")
        }
        onClick={() => handleDisplayMode("infinite")}
      >
        infinite Scroll
      </Button>
    </section>
  );
}

export default ToggleButtons;
