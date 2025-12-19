import { httpClient } from "../api/http-client";
import type {
  Task,
  CreateTaskDto,
  TaskStatus,
  BackendResponse,
  GroupedTasks,
} from "../models";

export const taskService = {
  getTasks: async (): Promise<GroupedTasks> => {
    const {
      data: { data },
    } = await httpClient.get<BackendResponse<GroupedTasks>>("/tasks");
    return data;
  },

  createTask: async (task: CreateTaskDto): Promise<Task> => {
    const { data } = await httpClient.post<Task>("/tasks", task);

    return data;
  },

  updateTaskStatus: async (
    taskId: string,
    status: TaskStatus
  ): Promise<Task> => {
    const { data } = await httpClient.put<Task>(`/tasks/${taskId}`, { status });

    return data;
  },
};
