import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { BoardContext } from "../context/BoardContext";
import { useTheme } from "../context/ThemeContext";
import DashboardNav from "../component/layout/DashboardNav";
import { FiTrash2, FiEdit2, FiCheck, FiX } from "react-icons/fi";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function Board() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  
  const { 
    boards, moveTask, addTask, deleteTask, updateTask, deleteBoard,
    updateTaskPriority, searchQuery, priorityFilter, setPriorityFilter 
  } = useContext(BoardContext);
  
  const [addingToColumn, setAddingToColumn] = useState(null);
  const [taskTitle, setTaskTitle] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const board = boards.find((b) => b.id === id);

  if (!board) return <div className="p-10 text-center text-gray-500">Board not found.</div>;

  // --- FILTER LOGIC ---
  const getFilteredCards = (cards) => {
    return cards.filter((card) => {
      const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = priorityFilter === "All" || card.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  };

  const handleCreateTask = (columnId) => {
    if (!taskTitle.trim()) return;
    addTask(board.id, columnId, taskTitle);
    setTaskTitle("");
    setAddingToColumn(null);
  };

  const saveEdit = (columnId) => {
    if (!editValue.trim()) return;
    updateTask(board.id, columnId, editingTaskId, editValue);
    setEditingTaskId(null);
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;
    moveTask(board.id, source, destination);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'light' ? 'bg-gray-50 text-black' : 'bg-black text-white'}`}>
      <DashboardNav />
      
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight">{board.title}</h1>
          <button 
          onClick={() => { 
            if(window.confirm("Delete entire board?")) { 
              deleteBoard(board.id); 
              navigate("/dashboard"); 
            }
          }}
          className="flex items-center justify-center gap-2 text-red-500 hover:bg-red-500/10 px-3 py-2 sm:px-4 rounded-xl transition-all font-bold cursor-pointer border border-transparent active:scale-95 w-fit"
        >
            <FiTrash2 className="text-lg sm:text-base" /> 
            {/* Text hides on small screens to prevent layout breaking */}
            <span className="hidden sm:inline text-sm">Delete Board</span>
          </button>
        </div>

        {/* Priority Filter Bar */}
        <div className="flex flex-wrap gap-2 sm: gap-3 mb-8 items-center bg-white/5 dark:bg-zinc-900/50 p-2 rounded-2xl w-full sm: w-fit border border-gray-100 dark:border-zinc-800">
          <span className="text-[10px] uppercase font-black px-3 opacity-40 tracking-widest block sm:w-auto mb-1 sm:mb-0">Filter:</span>
          <div className="flex flex-wrap gap-2">
            {["All", "High", "Medium", "Low"].map((p) => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={`px-3 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex-1 sm:flex-none text-center ${
                  priorityFilter === p 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
                  : theme === 'light'
                    ? "text-blue-600 hover:bg-blue-50" 
                    : "text-gray-400 hover:bg-zinc-800"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Board Grid */}
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 overflow-x-auto pb-10 items-start custom-scrollbar">
            {board.columns.map((column) => (
              <div 
                key={column.id} 
                className={`w-80 flex-shrink-0 rounded-2xl p-4 transition-all ${
                  theme === 'light' ? 'bg-gray-200/40 border border-gray-200/50' : 'bg-zinc-900/40 border border-zinc-800/50'
                }`}
              >
                <h3 className="font-black mb-5 flex justify-between items-center opacity-60 uppercase text-[10px] tracking-[0.2em] px-1">
                  {column.title}
                  <span className="bg-white/50 dark:bg-zinc-800 px-2 py-0.5 rounded-lg text-[9px]">{column.cards.length}</span>
                </h3>

                <Droppable droppableId={column.id}>
                  {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="flex flex-col gap-3 min-h-[200px]">
                      {getFilteredCards(column.cards).map((card, index) => (
                        <Draggable key={card.id} draggableId={card.id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`p-4 rounded-xl shadow-sm border group relative transition-all animate-in fade-in slide-in-from-bottom-2 ${
                                theme === 'light' ? 'bg-white border-gray-100 hover:shadow-md' : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
                              }`}
                            >
                              {/* Priority Badge */}
                              <button
                                onClick={() => {
                                  const prs = ["Low", "Medium", "High"];
                                  const next = prs[(prs.indexOf(card.priority || "Medium") + 1) % 3];
                                  updateTaskPriority(board.id, column.id, card.id, next);
                                }}
                                className={`mb-3 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider cursor-pointer transition-colors ${
                                  card.priority === "High" ? "bg-red-500/10 text-red-500" :
                                  card.priority === "Low" ? "bg-blue-500/10 text-blue-500" :
                                  "bg-gray-500/10 text-gray-500"
                                }`}
                              >
                                {card.priority || "Medium"}
                              </button>

                              {editingTaskId === card.id ? (
                                <div className="flex flex-col gap-2">
                                  <input 
                                    autoFocus 
                                    className="w-full bg-transparent border-b-2 border-blue-500 outline-none text-sm font-medium py-1" 
                                    value={editValue} 
                                    onChange={(e) => setEditValue(e.target.value)} 
                                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(column.id)} 
                                  />
                                  <div className="flex gap-3 mt-1">
                                    <button onClick={() => saveEdit(column.id)} className="text-green-500 text-[10px] font-bold flex items-center gap-1 uppercase tracking-tighter"><FiCheck /> Save</button>
                                    <button onClick={() => setEditingTaskId(null)} className="text-gray-400 text-[10px] font-bold flex items-center gap-1 uppercase tracking-tighter"><FiX /> Cancel</button>
                                  </div>
                                </div>
                              ) : (
                                <>
                                  <p className="text-sm font-semibold leading-relaxed pr-8">{card.title}</p>
                                  <div className="absolute top-4 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => { setEditingTaskId(card.id); setEditValue(card.title); }} className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors"><FiEdit2 size={12} /></button>
                                    <button onClick={() => deleteTask(board.id, column.id, card.id)} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"><FiTrash2 size={12} /></button>
                                  </div>
                                </>
                              )}
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>

                {/* Add Task */}
                {addingToColumn === column.id ? (
                  <div className="mt-4 animate-in zoom-in-95 duration-200">
                    <textarea 
                      autoFocus 
                      className="w-full p-3 rounded-xl border-2 dark:bg-zinc-800 dark:border-zinc-700 text-sm outline-none focus:border-blue-500 transition-all" 
                      placeholder="What needs to be done?" 
                      value={taskTitle} 
                      onChange={(e) => setTaskTitle(e.target.value)} 
                      onKeyDown={(e) => e.key === 'Enter' && handleCreateTask(column.id)} 
                    />
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => handleCreateTask(column.id)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all">Add Task</button>
                      <button onClick={() => setAddingToColumn(null)} className="text-gray-500 text-xs font-bold px-2">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <button 
                    onClick={() => setAddingToColumn(column.id)} 
                    className="mt-4 w-full py-2 rounded-xl text-center text-gray-400 hover:text-blue-600 hover:bg-blue-500/5 text-xs font-bold transition-all border border-transparent hover:border-blue-500/20"
                  >
                    + New Task
                  </button>
                )}
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}