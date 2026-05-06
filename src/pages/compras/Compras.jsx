import SidebarLayout from "../../components/SidebarLayout";

function Compras() {
  const compras = [
    {
      id: 1,
      factura: "FAC-001",
      proveedor: "Distribuidora XYZ",
      sucursal: "Centro",
      fecha: "2026-05-04",
      total: 150000,
      estado: "PENDIENTE",
    },
    {
      id: 2,
      factura: "FAC-002",
      proveedor: "Carnes Premium",
      sucursal: "Norte",
      fecha: "2026-05-03",
      total: 230000,
      estado: "COMPLETADA",
    },
    {
      id: 3,
      factura: "FAC-003",
      proveedor: "Lácteos del Caribe",
      sucursal: "Sur",
      fecha: "2026-05-02",
      total: 98000,
      estado: "CANCELADA",
    },
  ];

  const estadoColor = {
    PENDIENTE: "bg-yellow-100 text-yellow-700",
    PARCIAL: "bg-blue-100 text-blue-700",
    COMPLETADA: "bg-green-100 text-green-700",
    CANCELADA: "bg-red-100 text-red-700",
  };

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Compras</h1>
          <p className="text-gray-500">
            Gestiona compras y recepción de inventario
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Nueva Compra
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Factura</th>
              <th className="p-4">Proveedor</th>
              <th className="p-4">Sucursal</th>
              <th className="p-4">Fecha</th>
              <th className="p-4">Total</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {compras.map((compra) => (
              <tr key={compra.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{compra.factura}</td>
                <td className="p-4">{compra.proveedor}</td>
                <td className="p-4">{compra.sucursal}</td>
                <td className="p-4">{compra.fecha}</td>
                <td className="p-4">${compra.total}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${estadoColor[compra.estado]}`}
                  >
                    {compra.estado}
                  </span>
                </td>

                <td className="p-4 flex gap-2">
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded">
                    Editar
                  </button>

                  <button className="bg-green-600 text-white px-3 py-1 rounded">
                    Recibir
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

export default Compras;