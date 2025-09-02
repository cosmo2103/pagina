
const mensajes = [
    "¡Vamos Santa Fe, primer campeón de Colombia! 🦁",
    "La garra del León nunca se rinde 🔴⚪",
    "Santa Fe es pasión, historia y grandeza 💪",
    "¡Orgullo bogotano, siempre contigo Santa Fe! 🏆",
    "El rojo y blanco late en cada corazón cardenal ❤️"
];


function mostrarMensaje() {
    const mensaje = mensajes[Math.floor(Math.random() * mensajes.length)];
    document.getElementById("mensaje-motivacional").innerText = mensaje;
}


function toggleHistoria() {
    const historia = document.getElementById("historia");
    if (historia.style.display === "none") {
        historia.style.display = "block";
    } else {
        historia.style.display = "none";
    }
}


window.onload = mostrarMensaje;
