'use client';

import { Board } from '@/types';

interface SidebarProps {
  boards: Record<string, Board>;
  activeBoardId: string | null;
  onSelectBoard: (boardId: string) => void;
  onNewBoard: () => void;
  onDeleteBoard: (boardId: string) => void;
  onRenameBoard: (boardId: string, newName: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  boards,
  activeBoardId,
  onSelectBoard,
  onNewBoard,
  onDeleteBoard,
  onRenameBoard,
  isOpen,
  onClose,
}: SidebarProps) {
  const boardList = Object.values(boards);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-full bg-[#1A1D2E] border-r border-gray-800 z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } w-64 flex flex-col`}
      >
        <div className="p-6 border-b border-gray-800">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">Boards</h2>
            <button
              onClick={onClose}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>
          <button
            onClick={onNewBoard}
            className="w-full py-2 bg-[#47A8DF] text-white rounded-lg hover:bg-[#47A8DF]/90 transition-all font-medium"
          >
            + New Board
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {boardList.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              No boards yet. Create one to get started!
            </div>
          ) : (
            <div className="space-y-2">
              {boardList.map(board => (
                <div
                  key={board.id}
                  className={`group relative p-3 rounded-lg cursor-pointer transition-all ${
                    activeBoardId === board.id
                      ? 'bg-[#47A8DF] text-white'
                      : 'text-gray-400 hover:bg-[#0D0F1C] hover:text-white'
                  }`}
                >
                  <div
                    className="flex-1"
                    onClick={() => {
                      onSelectBoard(board.id);
                      onClose();
                    }}
                  >
                    <input
                      type="text"
                      value={board.name}
                      onChange={(e) => {
                        e.stopPropagation();
                        onRenameBoard(board.id, e.target.value);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="bg-transparent border-none outline-none w-full font-medium"
                    />
                  </div>
                  {boardList.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('Delete this board?')) {
                          onDeleteBoard(board.id);
                        }
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-400 transition-all"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-800 text-xs text-gray-500">
          <p>Kanban Board</p>
          <p className="mt-1">Built with Next.js & React</p>
        </div>
      </div>
    </>
  );
}
