import SidebarLayout from "../../components/SidebarLayout";

function Categorias() {
  const categorias = [
    {
      id: 1,
      nombre: "Comidas",
      descripcion: "Platos principales",
      padre: "Ninguna",
      activo: true,
    },
    {
      id: 2,
      nombre: "Bebidas",
      descripcion: "Bebidas frías y calientes",
      padre: "Ninguna",
      activo: true,
    },
    {
      id: 3,
      nombre: "Gaseosas",
      descripcion: "Subcategoría bebidas",
      padre: "Bebidas",
      activo: false,
    },
  ];

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Categorías</h1>
          <p className="text-gray-500">
            Gestiona categorías y subcategorías de productos
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Nueva Categoría
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Nombre</th>
              <th className="p-4">Descripción</th>
              <th className="p-4">Categoría Padre</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {categorias.map((categoria) => (
              <tr key={categoria.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{categoria.nombre}</td>
                <td className="p-4">{categoria.descripcion}</td>
                <td className="p-4">{categoria.padre}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      categoria.activo
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {categoria.activo ? "Activa" : "Inactiva"}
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

export default Categorias;