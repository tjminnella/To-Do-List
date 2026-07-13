export type TodoStatus = 'New' | 'InProgress' | 'Rejected' | 'Verified' | 'Completed';

export interface Todo {
  id: number;
  title: string;
  status: TodoStatus;
}

