import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../theme/themeSlice";
import { selectTheme } from "../themeSelectors";
import Button from "../../../shared/globalComponents/Button";
import { useCallback } from "react";
import LightThemeIcon from "../../../shared/icons/LightThemeIcon";
import DarkThemeIcon from "../../../shared/icons/DarkThemeIcon";

function ThemeToggle() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);
  const handleTheme = useCallback(() => dispatch(toggleTheme()), [dispatch]);

  return (
    <Button
      type={"button"}
      className={"navbar-form__button"}
      onClick={handleTheme}
      ariaLabel={'Change theme'}
    >
      {theme === "light" ? <LightThemeIcon /> : <DarkThemeIcon /> }
    </Button>
  );
}

export default ThemeToggle;
