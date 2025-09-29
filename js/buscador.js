
function buscarPokemon() {
    let nombre = document.getElementById("nombrePokemon").value.trim().toLowerCase();
    if (nombre === ""){
        document.getElementById("pokemon-card").innerHTML = `<p> Ingresa un nombre o numero  </p>`;
        return;
    }
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("Pokemon no encontrado");
            }
            return respuesta.json();

        })
        .then(datos => {
            document.getElementById("pokemon-card").innerHTML = `
            <h2>${datos.name.toUpperCase()}</h2>
            <img src="${datos.sprites.front_default}" alt="${datos.name}">
            <p><strong>ID:</strong> ${datos.id}</p>
            <p><strong>Altura:</strong> ${datos.height} dm</p>
            <p><strong>Peso:</strong> ${datos.weight} hg</p>
            <p><strong>Tipos:</strong> ${datos.types.map(t => t.type.name).join(', ')}</p>
            `;
        })
    .catch(() => {
        document.getElementById("pokemon-card").innerHTML = `<p>Pokemon No encontrado </p>`;
    });
}
