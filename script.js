// GUARDAR RESERVA
const form = document.getElementById("formReserva");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const reserva = {
      codigo: document.getElementById("codigo").value,
      profesor: document.getElementById("profesor").value,
      correo: document.getElementById("correo").value,
      lab: document.getElementById("lab").value,
      fecha: document.getElementById("fecha").value,
      inicio: document.getElementById("inicio").value,
      fin: document.getElementById("fin").value,
      motivo: document.getElementById("motivo").value
    };

    let reservas = JSON.parse(localStorage.getItem("reservas")) || [];
    reservas.push(reserva);
    localStorage.setItem("reservas", JSON.stringify(reservas));

    alert("✅ Reserva guardada correctamente");

    window.location.href = "index.html";
  });
}

// MOSTRAR RESERVAS
const tabla = document.getElementById("tabla");

if (tabla) {
  let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

  reservas.forEach(r => {
    let fila = `
      <tr>
        <td>${r.codigo}</td>
        <td>${r.profesor}</td>
        <td>${r.correo}</td>
        <td>${r.lab}</td>
        <td>${r.fecha}</td>
        <td>${r.inicio}</td>
        <td>${r.fin}</td>
        <td>${r.motivo}</td>
      </tr>
    `;
    tabla.innerHTML += fila;
  });
}