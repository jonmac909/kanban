'use client';

import { useState, useEffect } from 'react';
import { AppData, Board, Column } from '@/types';

const STORAGE_KEY = 'kanban-data';

const createDefaultBoard = (): { board: Board; columns: Record<string, Column> } => {
  const boardId = crypto.randomUUID();
  const todoId = crypto.randomUUID();
  const inProgressId = crypto.randomUUID();
  const doneId = crypto.randomUUID();

  return {
    board: {
      id: boardId,
      name: 'My First Board',
      columnOrder: [todoId, inProgressId, doneId],
    },
    columns: {
      [todoId]: { id: todoId, title: 'To Do', cardIds: [] },
      [inProgressId]: { id: inProgressId, title: 'In Progress', cardIds: [] },
      [doneId]: { id: doneId, title: 'Done', cardIds: [] },
    },
  };
};

const getInitialData = (): AppData => {
  const { board, columns } = createDefaultBoard();
  return {
    boards: { [board.id]: board },
    columns,
    cards: {},
    activeBoardId: board.id,
  };
};

export const useLocalStorage = () => {
  const [data, setData] = useState<AppData>(getInitialData());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setData(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored data:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [data, isLoaded]);

  return { data, setData, isLoaded };
};
