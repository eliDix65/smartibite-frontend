import SidebarLayout from "../../components/SidebarLayout";

function User() {
  const usuarios = [
    {
      id: 1,
      nombre: "Ana García",
      correo: "ana@smartbite.com",
      rol: "Administrador",
      sucursal: "Centro",
      estado: "Activo",
    },
    {
      id: 2,
      nombre: "Carlos Pérez",
      correo: "carlos@smartbite.com",
      rol: "Mesero",
      sucursal: "Norte",
      estado: "Activo",
    },
    {
      id: 3,
      nombre: "Laura Gómez",
      correo: "laura@smartbite.com",
      rol: "Inventario",
      sucursal: "Sur",
      estado: "Inactivo",
    },
  ];

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Usuarios</h1>
          <p className="text-gray-500">
            Gestiona los usuarios del sistema
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Nuevo Usuario
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Nombre</th>
              <th className="p-4">Correo</th>
              <th className="p-4">Rol</th>
              <th className="p-4">Sucursal</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((usuario) => (
              <tr
                key={usuario.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">{usuario.nombre}</td>
                <td className="p-4">{usuario.correo}</td>
                <td className="p-4">{usuario.rol}</td>
                <td className="p-4">{usuario.sucursal}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      usuario.estado === "Activo"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {usuario.estado}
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

export default User;