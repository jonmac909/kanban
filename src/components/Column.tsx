'use client';

import { Column as ColumnType, Card as CardType } from '@/types';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import Card from './Card';

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
  index: number;
  onAddCard: (columnId: string) => void;
  onEditCard: (card: CardType) => void;
  onDeleteCard: (cardId: string) => void;
  onDeleteColumn: (columnId: string) => void;
  onEditColumn: (columnId: string, newTitle: string) => void;
  onClearColumn?: (columnId: string) => void;
}

export default function Column({
  column,
  cards,
  index,
  onAddCard,
  onEditCard,
  onDeleteCard,
  onDeleteColumn,
  onEditColumn,
  onClearColumn,
}: ColumnProps) {
  return (
    <Draggable draggableId={column.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className="bg-[#0D0F1C]/50 rounded-2xl p-4 min-w-[320px] max-w-[320px] flex flex-col"
        >
          <div {...provided.dragHandleProps} className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <input
                type="text"
                value={column.title}
                onChange={(e) => onEditColumn(column.id, e.target.value)}
                className="font-bold text-lg bg-transparent border-none outline-none text-white flex-1"
              />
              {onClearColumn && cards.length > 0 && (
                <button
                  onClick={() => onClearColumn(column.id)}
                  className="text-gray-400 hover:text-yellow-400 ml-2 text-xs"
                  title="Clear all cards"
                >
                  🗑️
                </button>
              )}
              <button
                onClick={() => onDeleteColumn(column.id)}
                className="text-gray-400 hover:text-red-400 ml-2"
              >
                ✕
              </button>
            </div>
            <div className="text-gray-400 text-sm">
              {cards.length} {cards.length === 1 ? 'card' : 'cards'}
            </div>
          </div>

          <Droppable droppableId={column.id} type="CARD">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`flex-1 overflow-y-auto min-h-[200px] ${
                  snapshot.isDraggingOver ? 'bg-[#47A8DF]/5 rounded-xl' : ''
                }`}
              >
                {cards.map((card, idx) => (
                  <Card
                    key={card.id}
                    card={card}
                    index={idx}
                    onEdit={onEditCard}
                    onDelete={onDeleteCard}
                  />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <button
            onClick={() => onAddCard(column.id)}
            className="mt-4 w-full py-2 text-gray-400 hover:text-[#47A8DF] hover:bg-[#47A8DF]/10 rounded-lg transition-all font-medium"
          >
            + Add Card
          </button>
        </div>
      )}
    </Draggable>
  );
}
