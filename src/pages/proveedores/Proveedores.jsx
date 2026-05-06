import SidebarLayout from "../../components/SidebarLayout";

function Proveedores() {
  const proveedores = [
    {
      id: 1,
      nombre: "Distribuidora XYZ",
      nit: "900123456-1",
      telefono: "6015551234",
      email: "ventas@xyz.com",
      direccion: "Calle 123 #45-67",
      activo: true,
    },
    {
      id: 2,
      nombre: "Carnes Premium",
      nit: "800987654-2",
      telefono: "3101234567",
      email: "contacto@carnespremium.com",
      direccion: "Cra 10 #20-30",
      activo: false,
    },
  ];

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Proveedores</h1>
          <p className="text-gray-500">
            Gestiona proveedores de insumos
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Nuevo Proveedor
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Nombre</th>
              <th className="p-4">NIT</th>
              <th className="p-4">Teléfono</th>
              <th className="p-4">Email</th>
              <th className="p-4">Dirección</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {proveedores.map((proveedor) => (
              <tr key={proveedor.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{proveedor.nombre}</td>
                <td className="p-4">{proveedor.nit}</td>
                <td className="p-4">{proveedor.telefono}</td>
                <td className="p-4">{proveedor.email}</td>
                <td className="p-4">{proveedor.direccion}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      proveedor.activo
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {proveedor.activo ? "Activo" : "Inactivo"}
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

export default Proveedores;