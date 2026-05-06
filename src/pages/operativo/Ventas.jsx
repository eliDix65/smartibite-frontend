import SidebarLayout from "../../components/SidebarLayout";

function Ventas() {
  const ventas = [
    {
      id: 1,
      ordenId: 1,
      mesa: "Mesa 2",
      total: 40000,
      fecha: "2026-05-04 14:20",
      estado: "COMPLETADA",
    },
    {
      id: 2,
      ordenId: 2,
      mesa: "Mesa 4",
      total: 65000,
      fecha: "2026-05-04 15:10",
      estado: "COMPLETADA",
    },
  ];

  return (
    <SidebarLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Ventas</h1>
          <p className="text-gray-500">
            Historial de ventas generadas
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Venta ID</th>
              <th className="p-4">Orden</th>
              <th className="p-4">Mesa</th>
              <th className="p-4">Total</th>
              <th className="p-4">Fecha</th>
              <th className="p-4">Estado</th>
            </tr>
          </thead>

          <tbody>
            {ventas.map((venta) => (
              <tr key={venta.id} className="border-t hover:bg-gray-50">
                <td className="p-4">#{venta.id}</td>
                <td className="p-4">#{venta.ordenId}</td>
                <td className="p-4">{venta.mesa}</td>
                <td className="p-4">${venta.total}</td>
                <td className="p-4">{venta.fecha}</td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {venta.estado}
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

export default Ventas;