import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const ingresar = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">SmartBite</h1>

        <p className="text-center text-gray-500 mb-6">
          Inicia sesión para continuar
        </p>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Usuario"
            className="border p-3 rounded-lg"
          /><br />

          <input
            type="password"
            placeholder="Contraseña"
            className="border p-3 rounded-lg"
          /><br /> 

          <button
            onClick={ingresar}
            className="bg-blue-600 text-white p-3 rounded-lg"
          >
            Ingresar
          </button>

          <p className="text-center text-sm text-gray-500">
            ¿No tienes cuenta?{" "}
            <Link to="/registro" className="text-blue-600 font-semibold">
              Regístrate
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;