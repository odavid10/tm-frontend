import { useEffect, useState } from "react";

import { Navbar } from "../../components";
import { Sections } from "../../components/Sections/Sections";
import { STATUS, type GroupedTasks } from "../../models";
import { taskService } from "../../services";

export const Dashboard = () => {
  const [tasks, setTasks] = useState<GroupedTasks>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setIsLoading(true);
        const data = await taskService.getTasks();
        setTasks(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error cargando tareas", error);
      }
    };
    fetchTasks();
  }, []);
  useEffect(() => {
    console.log("tasks", tasks);
  }, [tasks]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="pt-24 pb-12 sm:px-10" style={{ padding: 12 }}>
        <div className="max-w-full mx-auto">
          <header style={{ marginBottom: 12 }}>
            <h1 className="text-2xl font-bold text-gray-800">
              Resumen de Tareas
            </h1>
            <p className="text-gray-500 text-sm">
              Monitorea el estado de tus proyectos en tiempo real.
            </p>
          </header>

          {!isLoading && tasks ? (
            <div className="grid grid-cols-3 md:grid-cols-3">
              <Sections
                title="Pendientes"
                value={tasks[STATUS.pending].length}
                tasks={tasks[STATUS.pending]}
                colorClass="text-blue-600"
              />
              <Sections
                title="En Progreso"
                value={tasks[STATUS.inProgress].length}
                tasks={tasks[STATUS.inProgress]}
                colorClass="text-yellow-500"
              />
              <Sections
                title="Completadas"
                value={tasks[STATUS.complete].length}
                tasks={tasks[STATUS.complete]}
                colorClass="text-green-600"
              />
            </div>
          ) : null}
          {/* <Sections
            title="Aquí aparecerá el listado detallado de tus tareas..."
            value={0}
            colorClass="text-green-600"
          /> */}
        </div>
      </main>
    </div>
  );
};
