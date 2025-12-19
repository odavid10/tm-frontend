import { TaskItem } from "../TaskItem/TaskItem";

interface TaskListProps {
  tasks: number[];
}

export const TaskList = ({ tasks }: TaskListProps) => {
  if (!tasks.length) return;
  return [0, 0, 0].map((task, i) => <TaskItem key={i} />);
};
