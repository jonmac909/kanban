'use client';

import { Card as CardType } from '@/types';
import { Draggable } from '@hello-pangea/dnd';
import AgentStatusBadge from './AgentStatusBadge';

interface CardProps {
  card: CardType;
  index: number;
  onEdit: (card: CardType) => void;
  onDelete: (cardId: string) => void;
}

const priorityColors = {
  low: '#4CAF50',
  medium: '#FF9800',
  high: '#F44336',
};

export default function Card({ card, index, onEdit, onDelete }: CardProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-[#1A1D2E] rounded-xl p-4 mb-3 cursor-pointer transition-all hover:shadow-lg hover:shadow-[#47A8DF]/10 ${
            snapshot.isDragging ? 'shadow-xl shadow-[#47A8DF]/20 rotate-2' : ''
          }`}
          onClick={() => onEdit(card)}
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-white flex-1">{card.title}</h3>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(card.id);
              }}
              className="text-gray-400 hover:text-red-400 ml-2 text-sm"
            >
              ✕
            </button>
          </div>

          {card.description && (
            <p className="text-gray-400 text-sm mb-3 line-clamp-2">
              {card.description}
            </p>
          )}

          <div className="flex flex-wrap gap-2 mb-3">
            {card.labels.map((label, idx) => (
              <span
                key={idx}
                className="w-8 h-2 rounded-full"
                style={{ backgroundColor: label }}
              />
            ))}
          </div>

          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center gap-2">
              <span
                className="px-2 py-1 rounded-md font-medium"
                style={{
                  backgroundColor: `${priorityColors[card.priority]}20`,
                  color: priorityColors[card.priority],
                }}
              >
                {card.priority}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <AgentStatusBadge
                assignee={card.assignee}
                status={card.status}
                size="sm"
              />
              {card.dueDate && (
                <span className="text-gray-400">{formatDate(card.dueDate)}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
