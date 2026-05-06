import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/LoginUniversla";
import RegistrarUsuario from "./pages/RegistrarUsuario";
import Dashboard from "./pages/dashboard/Dashboard";
import User from "./pages/usuarios/User";
import Productos from "./pages/productos/Productos";
import Inventario from "./pages/inventario/Inventario";
import Compras from "./pages/compras/Compras";
import Proveedores from "./pages/proveedores/Proveedores";
import Sucursales from "./pages/sucursales/Sucursales";
import Recetas from "./pages/recetas/Recetas";
import Categorias from "./pages/categorias/Categorias";
import Mesa from "./pages/operativo/Mesa";
import CrearOrden from "./pages/operativo/CrearOrden";
import DetalleOrden from "./pages/operativo/DetalleOrden";
import Facturas from "./pages/operativo/Facturas";
import Ventas from "./pages/operativo/Ventas";
import RegistrarPago from "./pages/operativo/RegistrarPago";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/registro" element={<RegistrarUsuario />} />
        <Route path="/usuarios" element={<User/>} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/compras" element={<Compras />} />
        <Route path="/proveedores" element={<Proveedores />} />
        <Route path="/sucursales" element={<Sucursales />} />
        <Route path="/recetas" element={<Recetas />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/mesa" element={<Mesa />} />
        <Route path="/crear-orden" element={<CrearOrden />} />
        <Route path="/detalle-orden" element={<DetalleOrden />} />
        <Route path="/factura" element={<Facturas />} />
        <Route path="/ventas" element={<Ventas />} />
        <Route path="/registrar-pago" element={<RegistrarPago />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;