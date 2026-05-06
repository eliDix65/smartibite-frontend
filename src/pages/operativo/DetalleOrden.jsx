import SidebarLayout from "../../components/SidebarLayout";

function DetalleOrden() {
  const productos = [
    {
      id: 1,
      nombre: "Hamburguesa Clásica",
      cantidad: 2,
      precio: 15000,
    },
    {
      id: 2,
      nombre: "Coca Cola",
      cantidad: 2,
      precio: 5000,
    },
  ];

  const total = productos.reduce(
    (acc, item) => acc + item.cantidad * item.precio,
    0
  );

  return (
    <SidebarLayout>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow p-8 mb-6">
          <h1 className="text-3xl font-bold">Orden #001</h1>
          <p className="text-gray-500">Mesa 2 • Estado: PENDIENTE</p>
        </div>

        <div className="bg-white rounded-2xl shadow overflow-hidden mb-6">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">Producto</th>
                <th className="p-4">Cantidad</th>
                <th className="p-4">Precio</th>
                <th className="p-4">Subtotal</th>
                <th className="p-4">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id} className="border-t">
                  <td className="p-4">{producto.nombre}</td>
                  <td className="p-4">{producto.cantidad}</td>
                  <td className="p-4">${producto.precio}</td>
                  <td className="p-4">
                    ${producto.cantidad * producto.precio}
                  </td>
                  <td className="p-4">
                    <button className="bg-red-500 text-white px-3 py-1 rounded">
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            Total: ${total}
          </h2>

          <div className="flex gap-3">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
              Agregar Producto
            </button>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              Registrar Pago
            </button>
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
}

export default DetalleOrden;