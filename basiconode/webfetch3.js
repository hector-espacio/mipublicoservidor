async function obtenerDatos() {
  try {
    const respuesta = await fetch("http://localhost:3002/productos", {
      method: "GET",
      headers: {
        "Accept": "application/json"
      }
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    console.log(datos);
    return datos;
  } catch (error) {
    console.error("Error al llamar al servidor:", error);
  }
}

obtenerDatos();
