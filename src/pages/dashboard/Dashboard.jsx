import SidebarLayout from "../../components/SidebarLayout";

function Dashboard() {
  const stats = [
    { title: "Usuarios Activos", value: 18 },
    { title: "Productos", value: 56 },
    { title: "Stock Bajo", value: 7 },
    { title: "Compras Pendientes", value: 4 },
  ];

  return (
    <SidebarLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-500">
          Bienvenido al panel administrativo de SmartBite
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-2xl shadow p-6"
          >
            <h2 className="text-gray-500 text-sm">{stat.title}</h2>
            <p className="text-3xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>
    </SidebarLayout>
  );
}

export default Dashboard;