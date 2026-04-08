export interface Todo {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  isFavorite: boolean;
  createdAt: number;
  deadline?: number;
}
