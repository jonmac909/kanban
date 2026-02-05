'use client';

import { useState, useEffect } from 'react';
import { Card, Priority } from '@/types';
import AgentStatusBadge from './AgentStatusBadge';

interface CardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (card: Partial<Card>) => void;
  card?: Card;
  columnId: string;
}

const PRESET_COLORS = [
  '#FF5733', '#33FF57', '#3357FF', '#FF33F5', '#F5FF33',
  '#33FFF5', '#FF8C33', '#8C33FF', '#33FF8C', '#FF3333',
];

const AGENTS = ['Neo', 'Tank', 'Trinity', 'Morpheus', 'Oracle', 'Ana'];
const STATUSES: Array<'assigned' | 'progress' | 'review' | 'done'> = ['assigned', 'progress', 'review', 'done'];

export default function CardModal({ isOpen, onClose, onSave, card, columnId }: CardModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [labels, setLabels] = useState<string[]>([]);
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [assignee, setAssignee] = useState<string>('');
  const [status, setStatus] = useState<'assigned' | 'progress' | 'review' | 'done' | ''>('');

  useEffect(() => {
    if (card) {
      setTitle(card.title);
      setDescription(card.description);
      setLabels(card.labels);
      setDueDate(card.dueDate || '');
      setPriority(card.priority);
      setAssignee(card.assignee || '');
      setStatus(card.status || '');
    } else {
      setTitle('');
      setDescription('');
      setLabels([]);
      setDueDate('');
      setPriority('medium');
      setAssignee('');
      setStatus('');
    }
  }, [card, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const cardData: Partial<Card> = {
      ...(card || {}),
      title: title.trim(),
      description: description.trim(),
      labels,
      dueDate: dueDate || undefined,
      priority,
      assignee: assignee || undefined,
      status: status || undefined,
    };

    onSave(cardData);
    onClose();
  };

  const toggleLabel = (color: string) => {
    setLabels(prev =>
      prev.includes(color)
        ? prev.filter(l => l !== color)
        : [...prev, color]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1A1D2E] rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">
            {card ? 'Edit Card' : 'New Card'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#0D0F1C] text-white rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#47A8DF]"
              placeholder="Enter card title..."
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#0D0F1C] text-white rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#47A8DF] min-h-[100px]"
              placeholder="Add a description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Labels
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => toggleLabel(color)}
                  className={`w-10 h-10 rounded-lg transition-all ${
                    labels.includes(color)
                      ? 'ring-2 ring-white ring-offset-2 ring-offset-[#1A1D2E] scale-110'
                      : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full bg-[#0D0F1C] text-white rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#47A8DF]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Priority
            </label>
            <div className="flex gap-2">
              {(['low', 'medium', 'high'] as Priority[]).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                    priority === p
                      ? 'bg-[#47A8DF] text-white'
                      : 'bg-[#0D0F1C] text-gray-400 hover:text-white'
                  }`}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Assignee
            </label>
            <select
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              className="w-full bg-[#0D0F1C] text-white rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#47A8DF]"
            >
              <option value="">Unassigned</option>
              {AGENTS.map(agent => (
                <option key={agent} value={agent}>
                  {agent}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as typeof status)}
              className="w-full bg-[#0D0F1C] text-white rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#47A8DF]"
            >
              <option value="">None</option>
              {STATUSES.map(s => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 bg-[#0D0F1C] text-gray-400 rounded-lg hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-[#47A8DF] text-white rounded-lg hover:bg-[#47A8DF]/90 transition-all font-medium"
            >
              {card ? 'Save' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
