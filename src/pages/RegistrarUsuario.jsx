function Register() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">
          Registrar Usuario
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Completa la información del empleado
        </p>
         
            <select className="border p-3 rounded-lg">
            <option value="">Seleccionar Estado</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>

            <input
            type="date"
            className="border p-3 rounded-lg"
          />

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Código"
            className="border p-3 rounded-lg"
          /><br /> 

          <input
            type="text"
            placeholder="Documento"
            className="border p-3 rounded-lg"
          /><br />

          <input
            type="text"
            placeholder="Cargo"
            className="border p-3 rounded-lg"
          /><br />  

          <input
            type="text"
            placeholder="Área"
            className="border p-3 rounded-lg"
          /><br />

         

       

          <button className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition">
            Registrar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;