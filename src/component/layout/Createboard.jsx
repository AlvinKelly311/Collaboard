import { useState, useContext } from "react";
import { BoardContext } from "../../context/BoardContext";
import { useNavigate } from "react-router-dom";
import { useTheme } from '../../context/ThemeContext';

const CreateBoard = ({ openModal, setOpenModal }) => {
  const [title, setTitle] = useState("");
  const { createBoard } = useContext(BoardContext);
  const navigate = useNavigate();
  const { theme } = useTheme();

  function handleCreateBoard() {
    if (!title.trim()) return;
    const newBoard = createBoard(title);
    setOpenModal(false);
    setTitle("");
    navigate(`/board/${newBoard.id}`);
  }

  // If the modal isn't supposed to be open, return nothing
  if (!openModal) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-100 p-4"
      onClick={() => setOpenModal(false)}
    >
      <div
        className={`p-6 rounded-xl w-full max-w-md shadow-2xl ${
          theme === "light" ? "bg-white" : "bg-zinc-900 text-white"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4">Create Board</h2>

        <form onSubmit={(e) => { e.preventDefault(); handleCreateBoard(); }}>
          <input
            type="text"
            autoFocus
            placeholder="Board name..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full border p-3 rounded-lg mb-6 outline-none ${
              theme === 'light' ? 'bg-white text-black' : 'bg-zinc-800 border-zinc-700 text-white'
            }`}
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="px-4 py-2 text-gray-500"
              onClick={() => {
                setOpenModal(false);
                setTitle("");
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBoard;