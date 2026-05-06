import SidebarLayout from "../../components/SidebarLayout";

function Facturas() {
  const facturas = [
    {
      id: 1,
      ventaId: 1,
      cliente: "Juan Pérez",
      total: 40000,
      fecha: "2026-05-04 14:25",
      estado: "EMITIDA",
    },
    {
      id: 2,
      ventaId: 2,
      cliente: "María Gómez",
      total: 65000,
      fecha: "2026-05-04 15:15",
      estado: "EMITIDA",
    },
  ];

  return (
    <SidebarLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Facturas</h1>
        <p className="text-gray-500">
          Historial de facturación generada
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Factura ID</th>
              <th className="p-4">Venta</th>
              <th className="p-4">Cliente</th>
              <th className="p-4">Total</th>
              <th className="p-4">Fecha</th>
              <th className="p-4">Estado</th>
            </tr>
          </thead>

          <tbody>
            {facturas.map((factura) => (
              <tr key={factura.id} className="border-t hover:bg-gray-50">
                <td className="p-4">#{factura.id}</td>
                <td className="p-4">#{factura.ventaId}</td>
                <td className="p-4">{factura.cliente}</td>
                <td className="p-4">${factura.total}</td>
                <td className="p-4">{factura.fecha}</td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {factura.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SidebarLayout>
  );
}

export default Facturas;