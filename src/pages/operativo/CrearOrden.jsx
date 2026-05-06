import SidebarLayout from "../../components/SidebarLayout";

function CrearOrden() {
  return (
    <SidebarLayout>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold mb-2">Crear Orden</h1>
        <p className="text-gray-500 mb-6">
          Registra una nueva orden para una mesa
        </p>

        <div className="flex flex-col gap-4">
          <select className="border p-3 rounded-lg">
            <option>Seleccionar Mesa</option>
            <option>Mesa 1</option>
            <option>Mesa 2</option>
            <option>Mesa 3</option>
          </select>

          <input
            type="text"
            placeholder="Cliente (Opcional)"
            className="border p-3 rounded-lg"
          />

          <button className="bg-blue-600 text-white py-3 rounded-lg">
            Crear Orden
          </button>
        </div>
      </div>
    </SidebarLayout>
  );
}

export default CrearOrden;