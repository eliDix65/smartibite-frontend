import SidebarLayout from "../../components/SidebarLayout";

function Recetas() {
  const recetas = [
    {
      id: 1,
      producto: "Hamburguesa Clásica",
      ingrediente: "Carne de Res",
      cantidad: 0.150,
      unidad: "kg",
    },
    {
      id: 2,
      producto: "Hamburguesa Clásica",
      ingrediente: "Pan Hamburguesa",
      cantidad: 2,
      unidad: "unidad",
    },
    {
      id: 3,
      producto: "Coca Cola Combo",
      ingrediente: "Coca Cola 400ml",
      cantidad: 1,
      unidad: "unidad",
    },
  ];

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Recetas</h1>
          <p className="text-gray-500">
            Gestiona ingredientes requeridos por producto
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Nueva Receta
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Producto</th>
              <th className="p-4">Ingrediente</th>
              <th className="p-4">Cantidad</th>
              <th className="p-4">Unidad</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {recetas.map((receta) => (
              <tr key={receta.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{receta.producto}</td>
                <td className="p-4">{receta.ingrediente}</td>
                <td className="p-4">{receta.cantidad}</td>
                <td className="p-4">{receta.unidad}</td>

                <td className="p-4 flex gap-2">
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded">
                    Editar
                  </button>

                  <button className="bg-red-500 text-white px-3 py-1 rounded">
                    Eliminar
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

export default Recetas;