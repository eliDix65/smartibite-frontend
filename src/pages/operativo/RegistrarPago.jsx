import SidebarLayout from "../../components/SidebarLayout";

function RegistrarPago() {
  const totalOrden = 40000;

  const pagos = [
    { id: 1, metodo: "EFECTIVO", monto: 15000 },
    { id: 2, metodo: "TARJETA", monto: 5000 },
  ];

  const totalPagado = pagos.reduce((acc, pago) => acc + pago.monto, 0);
  const saldoPendiente = totalOrden - totalPagado;

  return (
    <SidebarLayout>
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow p-8 mb-6">
          <h1 className="text-3xl font-bold">Registrar Pago</h1>
          <p className="text-gray-500">Orden #001</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-gray-500">Total Orden</p>
              <h2 className="text-2xl font-bold">${totalOrden}</h2>
            </div>

            <div>
              <p className="text-gray-500">Pagado</p>
              <h2 className="text-2xl font-bold text-green-600">
                ${totalPagado}
              </h2>
            </div>

            <div>
              <p className="text-gray-500">Saldo Pendiente</p>
              <h2 className="text-2xl font-bold text-red-600">
                ${saldoPendiente}
              </h2>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Pagos Realizados</h2>

          <div className="space-y-3">
            {pagos.map((pago) => (
              <div
                key={pago.id}
                className="flex justify-between border p-3 rounded-lg"
              >
                <span>{pago.metodo}</span>
                <span>${pago.monto}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold mb-4">Nuevo Pago</h2>

          <div className="flex flex-col gap-4">
            <select className="border p-3 rounded-lg">
              <option>Seleccionar Método</option>
              <option>Efectivo</option>
              <option>Tarjeta</option>
              <option>Transferencia</option>
            </select>

            <input
              type="number"
              placeholder="Monto"
              className="border p-3 rounded-lg"
            />

            <button className="bg-blue-600 text-white py-3 rounded-lg">
              Registrar Pago
            </button>
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
}

export default RegistrarPago;