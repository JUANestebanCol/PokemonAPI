fetch("https://pokeapi.co/api/v2/pokemon?offset=100&limit=100")
 .then(res => res.json())
 .then(datos => {
const contenedor = document.getElementById("pokemon-container");
contenedor.innerHTML = "";
datos.results.forEach (pokemon => {
fetch(pokemon.url)
.then(res => res.json())
.then(info => {
 contenedor.innerHTML +=`


<div class="pokemon-card">
<img src="${info.sprites.front_default}" alt="${info.name}">
 <p>${info.name}</p>
</div>`

 });
 });
 })
 .catch(error => {
 document.getElementById("pokemon-container").innerHTML = "Error al cargar los Pokémon";
 });
 