import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
    >
      {theme === "light" ? (
        <FiMoon className="text-black text-3xl font-extrabold" />
      ) : (
        <FiSun className="text-yellow-400 text-3xl font-extrabold" />
      )}
    </button>
  );
}