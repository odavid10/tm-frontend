export type TaskStatus = "pendiente" | "en progreso" | "completada";
export type TaskPriority = "baja" | "media" | "alta";

export interface BackendResponse<T> {
  status: string;
  data: T;
  count?: number;
}

export interface GroupedTasks {
  complete: Task[];
  inProgress: Task[];
  pending: Task[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
  userId: string;
}

export interface CreateTaskDto {
  title: string;
  description: string;
  status: TaskStatus;
}

export const STATUS = {
  complete: "complete",
  inProgress: "inProgress",
  pending: "pending",
};
