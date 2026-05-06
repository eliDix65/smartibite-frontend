import SidebarLayout from "../../components/SidebarLayout";

function Inventario() {
  const items = [
    {
      id: 1,
      nombre: "Carne de Res",
      stockActual: 50,
      stockMinimo: 20,
      unidad: "kg",
      costo: 12000,
      sucursal: "Centro",
    },
    {
      id: 2,
      nombre: "Pan Hamburguesa",
      stockActual: 8,
      stockMinimo: 15,
      unidad: "unidad",
      costo: 800,
      sucursal: "Centro",
    },
  ];

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Inventario</h1>
          <p className="text-gray-500">
            Gestiona insumos y stock disponible
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Nuevo Ítem
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Nombre</th>
              <th className="p-4">Stock Actual</th>
              <th className="p-4">Stock Mínimo</th>
              <th className="p-4">Unidad</th>
              <th className="p-4">Costo Unitario</th>
              <th className="p-4">Sucursal</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => {
              const stockBajo = item.stockActual <= item.stockMinimo;

              return (
                <tr key={item.id} className="border-t hover:bg-gray-50">
                  <td className="p-4">{item.nombre}</td>
                  <td className="p-4">{item.stockActual}</td>
                  <td className="p-4">{item.stockMinimo}</td>
                  <td className="p-4">{item.unidad}</td>
                  <td className="p-4">${item.costo}</td>
                  <td className="p-4">{item.sucursal}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        stockBajo
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {stockBajo ? "Stock Bajo" : "Normal"}
                    </span>
                  </td>

                  <td className="p-4 flex gap-2">
                    <button className="bg-yellow-500 text-white px-3 py-1 rounded">
                      Editar
                    </button>

                    <button className="bg-blue-600 text-white px-3 py-1 rounded">
                      Ajustar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </SidebarLayout>
  );
}

export default Inventario;