'use client';

import { useState } from 'react';
import { DragDropContext, Droppable, DropResult } from '@hello-pangea/dnd';
import { AppData, Card, Column as ColumnType } from '@/types';
import Column from './Column';
import CardModal from './CardModal';

interface BoardProps {
  data: AppData;
  setData: (data: AppData) => void;
}

export default function Board({ data, setData }: BoardProps) {
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | undefined>();
  const [activeColumnId, setActiveColumnId] = useState<string>('');

  const activeBoard = data.activeBoardId ? data.boards[data.activeBoardId] : null;

  if (!activeBoard) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">No board selected</h2>
          <p>Create a board to get started</p>
        </div>
      </div>
    );
  }

  const columns = activeBoard.columnOrder.map(id => data.columns[id]).filter(Boolean);

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, type } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    // Reordering columns
    if (type === 'COLUMN') {
      const newColumnOrder = Array.from(activeBoard.columnOrder);
      const [removed] = newColumnOrder.splice(source.index, 1);
      newColumnOrder.splice(destination.index, 0, removed);

      setData({
        ...data,
        boards: {
          ...data.boards,
          [activeBoard.id]: {
            ...activeBoard,
            columnOrder: newColumnOrder,
          },
        },
      });
      return;
    }

    // Moving cards
    const sourceColumn = data.columns[source.droppableId];
    const destColumn = data.columns[destination.droppableId];

    if (source.droppableId === destination.droppableId) {
      // Same column
      const newCardIds = Array.from(sourceColumn.cardIds);
      const [removed] = newCardIds.splice(source.index, 1);
      newCardIds.splice(destination.index, 0, removed);

      setData({
        ...data,
        columns: {
          ...data.columns,
          [sourceColumn.id]: {
            ...sourceColumn,
            cardIds: newCardIds,
          },
        },
      });
    } else {
      // Different columns
      const sourceCardIds = Array.from(sourceColumn.cardIds);
      const destCardIds = Array.from(destColumn.cardIds);
      const [removed] = sourceCardIds.splice(source.index, 1);
      destCardIds.splice(destination.index, 0, removed);

      setData({
        ...data,
        columns: {
          ...data.columns,
          [sourceColumn.id]: {
            ...sourceColumn,
            cardIds: sourceCardIds,
          },
          [destColumn.id]: {
            ...destColumn,
            cardIds: destCardIds,
          },
        },
      });
    }
  };

  const handleAddCard = (columnId: string) => {
    setActiveColumnId(columnId);
    setEditingCard(undefined);
    setCardModalOpen(true);
  };

  const handleEditCard = (card: Card) => {
    setEditingCard(card);
    setCardModalOpen(true);
  };

  const handleSaveCard = (cardData: Partial<Card>) => {
    if (editingCard) {
      // Update existing card
      setData({
        ...data,
        cards: {
          ...data.cards,
          [editingCard.id]: {
            ...editingCard,
            ...cardData,
          } as Card,
        },
      });
    } else {
      // Create new card
      const newCard: Card = {
        id: crypto.randomUUID(),
        title: cardData.title || '',
        description: cardData.description || '',
        labels: cardData.labels || [],
        dueDate: cardData.dueDate,
        priority: cardData.priority || 'medium',
      };

      const column = data.columns[activeColumnId];
      setData({
        ...data,
        cards: {
          ...data.cards,
          [newCard.id]: newCard,
        },
        columns: {
          ...data.columns,
          [activeColumnId]: {
            ...column,
            cardIds: [...column.cardIds, newCard.id],
          },
        },
      });
    }
  };

  const handleDeleteCard = (cardId: string) => {
    if (!confirm('Delete this card?')) return;

    const newColumns = { ...data.columns };
    Object.values(newColumns).forEach(col => {
      col.cardIds = col.cardIds.filter(id => id !== cardId);
    });

    const newCards = { ...data.cards };
    delete newCards[cardId];

    setData({
      ...data,
      columns: newColumns,
      cards: newCards,
    });
  };

  const handleAddColumn = () => {
    const title = prompt('Column name:');
    if (!title?.trim()) return;

    const newColumn: ColumnType = {
      id: crypto.randomUUID(),
      title: title.trim(),
      cardIds: [],
    };

    setData({
      ...data,
      columns: {
        ...data.columns,
        [newColumn.id]: newColumn,
      },
      boards: {
        ...data.boards,
        [activeBoard.id]: {
          ...activeBoard,
          columnOrder: [...activeBoard.columnOrder, newColumn.id],
        },
      },
    });
  };

  const handleDeleteColumn = (columnId: string) => {
    if (!confirm('Delete this column and all its cards?')) return;

    const column = data.columns[columnId];
    const newCards = { ...data.cards };
    column.cardIds.forEach(cardId => {
      delete newCards[cardId];
    });

    const newColumns = { ...data.columns };
    delete newColumns[columnId];

    setData({
      ...data,
      cards: newCards,
      columns: newColumns,
      boards: {
        ...data.boards,
        [activeBoard.id]: {
          ...activeBoard,
          columnOrder: activeBoard.columnOrder.filter(id => id !== columnId),
        },
      },
    });
  };

  const handleEditColumn = (columnId: string, newTitle: string) => {
    setData({
      ...data,
      columns: {
        ...data.columns,
        [columnId]: {
          ...data.columns[columnId],
          title: newTitle,
        },
      },
    });
  };

  const handleClearColumn = (columnId: string) => {
    if (!confirm('Clear all cards from this column?')) return;

    const column = data.columns[columnId];
    const newCards = { ...data.cards };
    column.cardIds.forEach(cardId => {
      delete newCards[cardId];
    });

    setData({
      ...data,
      cards: newCards,
      columns: {
        ...data.columns,
        [columnId]: {
          ...column,
          cardIds: [],
        },
      },
    });
  };

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex-1 overflow-x-auto">
          <Droppable droppableId="board" type="COLUMN" direction="horizontal">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex gap-6 p-6 h-full"
              >
                {columns.map((column, index) => {
                  const cards = column.cardIds
                    .map(id => data.cards[id])
                    .filter(Boolean);

                  return (
                    <Column
                      key={column.id}
                      column={column}
                      cards={cards}
                      index={index}
                      onAddCard={handleAddCard}
                      onEditCard={handleEditCard}
                      onDeleteCard={handleDeleteCard}
                      onDeleteColumn={handleDeleteColumn}
                      onEditColumn={handleEditColumn}
                      onClearColumn={handleClearColumn}
                    />
                  );
                })}
                {provided.placeholder}

                <button
                  onClick={handleAddColumn}
                  className="bg-[#0D0F1C]/30 rounded-2xl p-4 min-w-[320px] h-fit text-gray-400 hover:text-[#47A8DF] hover:bg-[#0D0F1C]/50 transition-all border-2 border-dashed border-gray-700 hover:border-[#47A8DF]"
                >
                  <div className="text-center font-medium py-8">+ Add Column</div>
                </button>
              </div>
            )}
          </Droppable>
        </div>
      </DragDropContext>

      <CardModal
        isOpen={cardModalOpen}
        onClose={() => setCardModalOpen(false)}
        onSave={handleSaveCard}
        card={editingCard}
        columnId={activeColumnId}
      />
    </>
  );
}
