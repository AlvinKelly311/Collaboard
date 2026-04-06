import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import InitialsAvatar from "../ui/InitialsAvatar";
import { useContext } from "react";
import { ProfileContext } from "../../context/ProfileContext";
import logo from '../../assets/CO-removebg-preview.png'
import SearchBar from '../SearchBar'
import ThemeToggle from '../ThemeToggle'
import { useTheme } from '../../context/ThemeContext'
import { FiMenu, FiX } from "react-icons/fi"; 

// ADDED: { setOpenModal } to the props list below
export default function DashboardNav({ setOpenModal }) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); 
  const { profile } = useContext(ProfileContext);
  const { theme } = useTheme();
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={`flex justify-between items-center p-4 border-b transition-colors duration-300 sticky top-0 z-40 ${
      theme === 'light' ? 'bg-white border-gray-200' : 'bg-black border-gray-800'
    }`}>
      
      {/* LEFT SIDE: Hamburger + Logo */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setMenuOpen(true)}
          className={`md:hidden p-1 text-2xl ${theme === 'light' ? 'text-black' : 'text-white'}`}
        >
          <FiMenu />
        </button>

        <img
          src={logo}
          className={`w-20 md:w-25 ${theme === 'dark' ? 'invert brightness-125' : ''}`}
          alt="Logo"
        />
        <p className={`hidden sm:block font-bold transition-colors duration-300 ${theme === 'light' ? 'text-black' : 'text-white'}`}>
          Dashboard
        </p>
      </div>

      {/* RIGHT SIDE: Search, Create, Theme, Profile */}
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-2">
          <div className="relative right-20">
            {/* DESKTOP BUTTON */}
            <button 
               onClick={() => setOpenModal(true)}
               className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
             >
              + Create Board
            </button>
          </div>
          <SearchBar />
        </div>
        
        <ThemeToggle />

        <div ref={dropdownRef} className="relative">
          <button onClick={() => setOpen(!open)} className="flex items-center cursor-pointer">
            <InitialsAvatar />
          </button>

          {open && (
            <div className={`absolute right-0 mt-2 w-40 border rounded-lg shadow-lg z-50 transition-colors duration-300 ${
                theme === 'light' 
                  ? 'bg-white border-gray-200 text-black' 
                  : 'bg-zinc-900 border-gray-700 text-white'
            }`}>
              <Link
                to={`/profile/${profile.username}`}
                className="hidden md:block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-lg"
              >
                View Profile
              </Link>

              <Link
                to="/settings/account"
                className="hidden md:block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Settings
              </Link>

              <button
                className={`block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer ${
                  'max-md:rounded-t-lg md:rounded-none' 
                } rounded-b-lg`}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* --- MOBILE SIDEBAR --- */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-60 transition-opacity md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`} 
        onClick={() => setMenuOpen(false)} 
      />

      <aside className={`fixed top-0 left-0 h-full w-72 z-70 transform transition-transform duration-300 ease-in-out md:hidden ${
        menuOpen ? "translate-x-0" : "-translate-x-full"
      } ${theme === 'light' ? 'bg-white text-black' : 'bg-zinc-900 text-white'}`}>
        
        <div className="p-5 flex justify-between items-center border-b border-gray-700/20">
          <span className="font-bold text-lg">Menu</span>
          <button onClick={() => setMenuOpen(false)} className="text-2xl p-1 cursor-pointer">
            <FiX />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-4">
          <SearchBar />
          <Link to={`/profile/${profile.username}`} onClick={() => setMenuOpen(false)} className="p-3 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg">👤 View Profile</Link>
          <Link to="/settings/account" onClick={() => setMenuOpen(false)} className="p-3 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg">⚙️ Settings</Link>
          <div className="mt-4 pt-4 border-t border-gray-700/20">
            {/* MOBILE SIDEBAR BUTTON */}
            <button 
               onClick={() => {
                 setMenuOpen(false); 
                 setOpenModal(true); 
               }}
               className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full cursor-pointer"
            >
               + Create Board
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}