import SidebarLayout from "../../components/SidebarLayout";

function Mesas() {
  const mesas = [
    { id: 1, numero: "Mesa 1", estado: "LIBRE", capacidad: 4 },
    { id: 2, numero: "Mesa 2", estado: "OCUPADA", capacidad: 6 },
    { id: 3, numero: "Mesa 3", estado: "LIBRE", capacidad: 2 },
    { id: 4, numero: "Mesa 4", estado: "RESERVADA", capacidad: 8 },
  ];

  const estadoColor = {
    LIBRE: "bg-green-100 text-green-700",
    OCUPADA: "bg-red-100 text-red-700",
    RESERVADA: "bg-yellow-100 text-yellow-700",
  };

  return (
    <SidebarLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Mesas</h1>
        <p className="text-gray-500">
          Gestiona el estado operativo de las mesas
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {mesas.map((mesa) => (
          <div
            key={mesa.id}
            className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{mesa.numero}</h2>

              <span
                className={`px-3 py-1 rounded-full text-sm ${estadoColor[mesa.estado]}`}
              >
                {mesa.estado}
              </span>
            </div>

            <p className="text-gray-500">
              Capacidad: {mesa.capacidad} personas
            </p>

            {mesa.estado === "LIBRE" ? (
              <button className="bg-blue-600 text-white py-2 rounded-lg">
                Crear Orden
              </button>
            ) : (
              <button className="bg-gray-800 text-white py-2 rounded-lg">
                Ver Orden
              </button>
            )}
          </div>
        ))}
      </div>
    </SidebarLayout>
  );
}

export default Mesas;