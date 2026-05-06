import SidebarLayout from "../../components/SidebarLayout";

function Sucursales() {
  const sucursales = [
    {
      id: 1,
      nombre: "Sucursal Centro",
      direccion: "Calle 10 #15-20",
      telefono: "6015551001",
      activo: true,
    },
    {
      id: 2,
      nombre: "Sucursal Norte",
      direccion: "Cra 20 #30-40",
      telefono: "6015551002",
      activo: false,
    },
  ];

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Sucursales</h1>
          <p className="text-gray-500">
            Gestiona las sedes del restaurante
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Nueva Sucursal
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Nombre</th>
              <th className="p-4">Dirección</th>
              <th className="p-4">Teléfono</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {sucursales.map((sucursal) => (
              <tr key={sucursal.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{sucursal.nombre}</td>
                <td className="p-4">{sucursal.direccion}</td>
                <td className="p-4">{sucursal.telefono}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      sucursal.activo
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {sucursal.activo ? "Activa" : "Inactiva"}
                  </span>
                </td>

                <td className="p-4 flex gap-2">
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded">
                    Editar
                  </button>

                  <button className="bg-red-500 text-white px-3 py-1 rounded">
                    Desactivar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SidebarLayout>
  );
}

export default Sucursales;