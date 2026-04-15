async function enviarGift() {
    alert("¡La función enviarGift se activó!");

    const input = document.getElementById("mensaje");
    const contenedorGifs = document.getElementById("gifs");

    if (!input || !contenedorGifs) {
        alert("Error: No encontré el input 'mensaje' o el div 'gifs' en el HTML");
        return;
    }

    const texto = input.value.trim();
    if (!texto) {
        alert("Escribe algo en el cuadro de texto");
        return;
    }

    try {
        const apiKey = "NzCWbplWPid4pXOx9FD3bqBZiNYwSyp7";
        const url = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${encodeURIComponent(texto)}&limit=1`;

        const res = await fetch(url);
        const data = await res.json();

        if (data.data && data.data.length > 0) {
            const gifUrl = data.data[0].images.fixed_height.url;
            
            contenedorGifs.innerHTML = `
                <div class="col-12 col-sm-6 col-md-3 mb-3 d-flex justify-content-center">
                    <div class="border rounded-3 shadow-sm" style="width: 300px; height: 300px;">
                        <img src="${gifUrl}" class="w-100 h-100 object-fit-cover rounded" alt="Gif">
                    </div>
                </div>
            `;
            input.value = "";
        } else {
            alert("GIPHY no encontró nada para: " + texto);
        }

    } catch (error) {
        alert("Hubo un error en la petición: " + error.message);
    }
}