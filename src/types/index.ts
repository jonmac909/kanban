export type Priority = 'low' | 'medium' | 'high';

export interface Card {
  id: string;
  title: string;
  description: string;
  labels: string[]; // color codes like '#FF5733'
  dueDate?: string;
  priority: Priority;
  assignee?: string;
  status?: 'progress' | 'assigned' | 'review' | 'done';
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface Board {
  id: string;
  name: string;
  columnOrder: string[];
}

export interface AppData {
  boards: Record<string, Board>;
  columns: Record<string, Column>;
  cards: Record<string, Card>;
  activeBoardId: string | null;
}
