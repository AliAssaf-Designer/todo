import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { undo, redo } from "../../../app/undoable";

export const useUndoRedoHotkeys = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleKeyDown = (e) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const ctrlKey = isMac ? e.metaKey : e.ctrlKey;

      if (!ctrlKey) return;

      // Undo: Ctrl + Z
      if (e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        dispatch(undo());
      }

      // Redo(MAC): Ctrl + Shift + Z
      if (isMac && e.key === "z" && e.shiftKey) {
        e.preventDefault();
        dispatch(redo());
      }

      // Redo(Windows / Linux ): Ctrl + y
      if (!isMac && e.key === "y") {
        e.preventDefault();
        dispatch(redo());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatch]);
};
