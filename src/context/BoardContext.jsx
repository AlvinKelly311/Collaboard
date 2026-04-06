import { createContext, useState, useEffect } from "react";

export const BoardContext = createContext();

export function BoardProvider({ children }) {
  const [boards, setBoards] = useState(() => {
    const savedBoards = localStorage.getItem("collabboard_data");
    return savedBoards ? JSON.parse(savedBoards) : [];
  });

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [priorityFilter, setPriorityFilter] = useState("All"); // Default to show everything

  useEffect(() => {
    localStorage.setItem("collabboard_data", JSON.stringify(boards));
  }, [boards]);

  // --- BOARD LOGIC ---
  function createBoard(title) {
    const newBoard = {
      id: crypto.randomUUID(),
      title,
      columns: [
        { id: "todo", title: "To Do", cards: [] },
        { id: "progress", title: "In Progress", cards: [] },
        { id: "done", title: "Done", cards: [] }
      ]
    };
    setBoards((prev) => [...prev, newBoard]);
    return newBoard;
  }

  const deleteBoard = (boardId) => {
    setBoards((prev) => prev.filter((board) => board.id !== boardId));
  };

  // --- TASK LOGIC ---
  const addTask = (boardId, columnId, taskTitle) => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id !== boardId) return board;
        return {
          ...board,
          columns: board.columns.map((col) => {
            if (col.id !== columnId) return col;
            return {
              ...col,
              cards: [...col.cards, { id: crypto.randomUUID(), title: taskTitle, priority: "Medium" }],
            };
          }),
        };
      })
    );
  };

  const updateTaskPriority = (boardId, columnId, taskId, newPriority) => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id !== boardId) return board;
        return {
          ...board,
          columns: board.columns.map((col) => {
            if (col.id !== columnId) return col;
            return {
              ...col,
              cards: col.cards.map((card) =>
                card.id === taskId ? { ...card, priority: newPriority } : card
              ),
            };
          }),
        };
      })
    );
  };

  const updateTask = (boardId, columnId, taskId, newTitle) => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id !== boardId) return board;
        return {
          ...board,
          columns: board.columns.map((col) => {
            if (col.id !== columnId) return col;
            return {
              ...col,
              cards: col.cards.map((card) => 
                card.id === taskId ? { ...card, title: newTitle } : card
              ),
            };
          }),
        };
      })
    );
  };

  const deleteTask = (boardId, columnId, taskId) => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id !== boardId) return board;
        return {
          ...board,
          columns: board.columns.map((col) => {
            if (col.id !== columnId) return col;
            return {
              ...col,
              cards: col.cards.filter((card) => card.id !== taskId),
            };
          }),
        };
      })
    );
  };

  const moveTask = (boardId, source, destination) => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id !== boardId) return board;
  
        // Create a fresh copy of columns and their cards
        const newColumns = board.columns.map(col => ({
          ...col,
          cards: [...col.cards]
        }));
        
        const sourceCol = newColumns.find(c => c.id === source.droppableId);
        const destCol = newColumns.find(c => c.id === destination.droppableId);
  
        // Remove from source, add to destination
        const [movedCard] = sourceCol.cards.splice(source.index, 1);
        destCol.cards.splice(destination.index, 0, movedCard);
  
        return { ...board, columns: newColumns };
      })
    );
  };
  
  return (
    <BoardContext.Provider value={{ 
      boards, 
      createBoard, 
      deleteBoard,
      addTask, 
      updateTask,
      deleteTask,
      isCreateModalOpen,
      setIsCreateModalOpen,
      searchQuery,    // Add this
      setSearchQuery,
      moveTask,
      priorityFilter, 
      setPriorityFilter,
      updateTaskPriority
    }}>
      {children}
    </BoardContext.Provider>
  );
}