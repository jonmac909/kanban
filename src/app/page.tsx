'use client';

import { useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import Sidebar from '@/components/Sidebar';
import Board from '@/components/Board';
import { Board as BoardType, Column } from '@/types';

export default function Home() {
  const { data, setData, isLoaded } = useLocalStorage();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-400">Loading...</div>
      </div>
    );
  }

  const activeBoard = data.activeBoardId ? data.boards[data.activeBoardId] : null;

  const handleNewBoard = () => {
    const name = prompt('Board name:');
    if (!name?.trim()) return;

    const boardId = crypto.randomUUID();
    const todoId = crypto.randomUUID();
    const inProgressId = crypto.randomUUID();
    const doneId = crypto.randomUUID();

    const newBoard: BoardType = {
      id: boardId,
      name: name.trim(),
      columnOrder: [todoId, inProgressId, doneId],
    };

    const newColumns: Record<string, Column> = {
      [todoId]: { id: todoId, title: 'To Do', cardIds: [] },
      [inProgressId]: { id: inProgressId, title: 'In Progress', cardIds: [] },
      [doneId]: { id: doneId, title: 'Done', cardIds: [] },
    };

    setData({
      ...data,
      boards: {
        ...data.boards,
        [boardId]: newBoard,
      },
      columns: {
        ...data.columns,
        ...newColumns,
      },
      activeBoardId: boardId,
    });
  };

  const handleSelectBoard = (boardId: string) => {
    setData({
      ...data,
      activeBoardId: boardId,
    });
  };

  const handleDeleteBoard = (boardId: string) => {
    const board = data.boards[boardId];
    
    // Delete all columns and cards associated with this board
    const newColumns = { ...data.columns };
    const newCards = { ...data.cards };
    
    board.columnOrder.forEach(columnId => {
      const column = data.columns[columnId];
      if (column) {
        column.cardIds.forEach(cardId => {
          delete newCards[cardId];
        });
        delete newColumns[columnId];
      }
    });

    const newBoards = { ...data.boards };
    delete newBoards[boardId];

    const boardIds = Object.keys(newBoards);
    const newActiveBoardId = data.activeBoardId === boardId
      ? (boardIds.length > 0 ? boardIds[0] : null)
      : data.activeBoardId;

    setData({
      boards: newBoards,
      columns: newColumns,
      cards: newCards,
      activeBoardId: newActiveBoardId,
    });
  };

  const handleRenameBoard = (boardId: string, newName: string) => {
    if (!newName.trim()) return;
    
    setData({
      ...data,
      boards: {
        ...data.boards,
        [boardId]: {
          ...data.boards[boardId],
          name: newName.trim(),
        },
      },
    });
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar
        boards={data.boards}
        activeBoardId={data.activeBoardId}
        onSelectBoard={handleSelectBoard}
        onNewBoard={handleNewBoard}
        onDeleteBoard={handleDeleteBoard}
        onRenameBoard={handleRenameBoard}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-[#1A1D2E] border-b border-gray-800 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-2xl font-bold text-white">
              {activeBoard?.name || 'Kanban Board'}
            </h1>
          </div>
          <button
            onClick={handleNewBoard}
            className="hidden sm:block px-4 py-2 bg-[#47A8DF] text-white rounded-lg hover:bg-[#47A8DF]/90 transition-all font-medium"
          >
            + New Board
          </button>
        </header>

        {/* Board */}
        <Board data={data} setData={setData} />
      </div>
    </div>
  );
}
