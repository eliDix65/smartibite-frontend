import { Link } from "react-router-dom";

function SidebarLayout({ children }) {
  const menuItems = [
    { name: "Dashboard-", path: "/dashboard" },
    { name: "Usuarios-", path: "/usuarios" },  
    { name: "Productos-", path: "/productos" },
    { name: "Inventario-", path: "/inventario" },
    { name: "Compras-", path: "/compras" },
    { name: "Proveedores-", path: "/proveedores" },
    { name: "Sucursales-", path: "/sucursales" },
    { name: "Recetas-", path: "/recetas" },
    { name: "Categorías-", path: "/categorias" },
    { name: "Mesa-", path: "/mesa" },
    { name: "Crear Orden-", path: "/crear-orden" },
    { name: "Detalle Orden-", path: "/detalle-orden" },
    { name: "Factura-", path: "/factura" },
    { name: "Registrar Pago-", path: "/registrar-pago" },
    { name: "Ventas-", path: "/ventas" },


  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-gray-900 text-white p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-8">SmartBite</h1>

        <nav className="flex flex-col gap-3">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="p-3 rounded-lg hover:bg-gray-800 transition duration-200"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}

export default SidebarLayout;