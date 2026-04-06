import { useState, useRef, useEffect, useContext } from "react";
import { FiSearch } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext"; // <-- IMPORT THE HOOK
import { BoardContext } from '../context/BoardContext'
export default function SearchBar() {
  const { theme } = useTheme(); // <-- GET THE THEME
  const { searchQuery, setSearchQuery } = useContext(BoardContext);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current.focus();
  }, [open]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        if (value === "") setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "/") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="flex items-center px-3 py-1">
      <FiSearch 
        className={`text-2xl cursor-pointer ${theme === "light" ? "text-black" : "text-white"}`}
        onClick={() => setOpen(true)}
      />

      <input
        ref={inputRef}
        type="text"
        placeholder="Search boards..."
        value={searchQuery} // 2. Use global value
        onChange={(e) => setSearchQuery(e.target.value)} // 3. Update global value
        className={`ml-2 outline-none bg-transparent transition-all duration-300 ${
          open || searchQuery ? "w-40 opacity-100" : "w-0 opacity-0"
        } ${theme === "light" ? "text-black" : "text-white"}`}
      />
    </div>
  );
}
