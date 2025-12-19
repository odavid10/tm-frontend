import type { Task } from "../../models";

interface SectionsProps {
  title: string;
  tasks: Task[];
  value: number | string;
  colorClass?: string;
}

export const Sections = ({
  title,
  value,
  tasks,
  colorClass = "text-blue-600",
}: SectionsProps) => {
  return (
    <div
      className="flex flex-col p-8 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full"
      style={{ marginBottom: 20 }}
    >
      <h3
        className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6"
        style={{ marginRight: 10, marginTop: 3 }}
      >
        {title}
        {value != 0 && (
          <div className="flex items-center justify-center">
            <p className={`text-7xl font-extrabold ${colorClass}`}>{value}</p>
          </div>
        )}
      </h3>
      <ul>
        {tasks.map((task) => (
          <li key={task.title}>
            <div>
              <p>{task.title}</p>
              <p>{task.description}</p>
              <p>
                Prioridad: <b>{task.priority}</b>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
