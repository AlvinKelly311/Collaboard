import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import DashboardNav from "../component/layout/DashboardNav";
import CreateBoard from "../component/layout/Createboard"; 
import { useTheme } from "../context/ThemeContext";
import { BoardContext } from "../context/BoardContext";

export default function Dashboard() {
  const { theme } = useTheme();
  const { boards } = useContext(BoardContext);
  const navigate = useNavigate();
  const [openModal, setOpenModal] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "light" ? "bg-gray-50/50 text-black" : "bg-black text-white"
      }`}
    >
      <DashboardNav setOpenModal={setOpenModal} />

      <div className="p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Your Boards</h1>

        {/* EMPTY STATE */}
        {boards.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-400">
            <div 
              onClick={() => setOpenModal(true)}
              className="w-64 h-40 border-2 border-dashed border-gray-300 dark:border-zinc-700 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white dark:hover:bg-zinc-900 hover:shadow-xl transition-all mb-4"
            >
              <span className="text-4xl text-gray-300">+</span>
            </div>
            <p className="font-medium">No boards yet</p>
            <p className="text-sm">Create your first board to get started</p>
          </div>
        ) : (
          /* GRID VIEW */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {/* CREATE NEW BOARD CARD */}
            <div
              onClick={() => setOpenModal(true)}
              className={`
                cursor-pointer border-2 border-dashed rounded-xl
                flex items-center justify-center transition-all min-h-40
                ${theme === 'light' 
                  ? 'border-gray-300 bg-white/50 hover:bg-white hover:border-blue-400 hover:shadow-lg' 
                  : 'border-zinc-800 bg-transparent hover:bg-zinc-900 hover:border-blue-500'
                }
              `}
            >
              <div className="flex flex-col items-center gap-2 text-gray-400 hover:text-blue-500">
                <span className="text-2xl">+</span>
                <span className="font-medium">New Board</span>
              </div>
            </div>

            {/* MAPPING BOARDS */}
            {boards.map((board) => (
              <div
                key={board.id}
                onClick={() => navigate(`/board/${board.id}`)}
                className={`
                  cursor-pointer p-5 rounded-xl transition-all min-h-40 flex flex-col justify-between
                  hover:scale-[1.02] active:scale-95
                  ${theme === 'light' 
                    ? 'bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]' 
                    : 'bg-zinc-900 border border-zinc-800 hover:border-zinc-600'
                  }
                `}
              >
                <h2 className="font-bold text-lg leading-tight">
                  {board.title}
                </h2>

                <div className="flex justify-between items-end mt-4">
                   <div className="px-2 py-1 bg-blue-50 dark:bg-blue-900/20 rounded text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                    {board.columns?.length || 0} Columns
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <CreateBoard openModal={openModal} setOpenModal={setOpenModal} />
      </div>
    </div>
  );
}