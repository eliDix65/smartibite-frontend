import SidebarLayout from "../../components/SidebarLayout";

function Productos() {
  const productos = [
    {
      id: 1,
      nombre: "Hamburguesa Clásica",
      descripcion: "Pan, carne, queso",
      precio: 15000,
      categoria: "Comidas",
      sucursal: "Centro",
      disponible: true,
    },
    {
      id: 2,
      nombre: "Coca Cola",
      descripcion: "Bebida 400ml",
      precio: 5000,
      categoria: "Bebidas",
      sucursal: "Norte",
      disponible: false,
    },
  ];

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Productos</h1>
          <p className="text-gray-500">
            Gestiona el menú del restaurante
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Nuevo Producto
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Nombre</th>
              <th className="p-4">Descripción</th>
              <th className="p-4">Precio</th>
              <th className="p-4">Categoría</th>
              <th className="p-4">Sucursal</th>
              <th className="p-4">Disponible</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{producto.nombre}</td>
                <td className="p-4">{producto.descripcion}</td>
                <td className="p-4">${producto.precio}</td>
                <td className="p-4">{producto.categoria}</td>
                <td className="p-4">{producto.sucursal}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      producto.disponible
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {producto.disponible ? "Disponible" : "No Disponible"}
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

export default Productos;