const container = document.getElementById("pokemonContainer");

const searchInput = document.getElementById("searchInput");

const buttons = document.querySelectorAll(".filters button");

let allPokemon = [];

let currentType = "all";


// FETCH
async function fetchPokemon() {

    try {

        loader.style.display = "flex";

        const promises = Array.from(
            { length: 200 },
            async (_, index) => {

                const response = await fetch(
                    `https://pokeapi.co/api/v2/pokemon/${index + 1}`
                );

                return await response.json();
            }
        );

        allPokemon = await Promise.all(promises);

        renderPokemon(allPokemon);

    } catch (error) {

        console.error(error);

        container.innerHTML = `
            <p>Error cargando Pokémon</p>
        `;

    } finally {

        // 🔥 SIEMPRE se ejecuta
        loader.style.display = "none";
    }
}


// RENDER
function renderPokemon(pokemonList) {

    container.innerHTML = "";

    pokemonList.forEach(pokemon => {

        const card = document.createElement("div");

        card.classList.add("card");

        // Tipos
        const types = pokemon.types
            .map(t => t.type.name)
            .join(", ");

        card.innerHTML = `
            <img
                src="${pokemon.sprites.front_default}"
                alt="${pokemon.name}"
            >

            <h2>
                #${pokemon.id} ${pokemon.name}
            </h2>

            <p class="types-text">
                Tipo: ${types}
            </p>
        `;

        container.appendChild(card);
    });
}

// FILTROS
function applyFilters() {

    const search = searchInput.value
        .toLowerCase()
        .trim();

    let filtered = allPokemon;


    // FILTRAR TIPO
    if (currentType !== "all") {

        filtered = filtered.filter(pokemon =>

            pokemon.types.some(type =>

                type.type.name === currentType
            )
        );
    }


    // FILTRAR BUSCADOR
    filtered = filtered.filter(pokemon =>

        pokemon.name.includes(search)
    );

    renderPokemon(filtered);
}


// BUSCADOR
searchInput.addEventListener("input", applyFilters);


// BOTONES
buttons.forEach(button => {

    button.addEventListener("click", () => {

        currentType = button.dataset.type;

        applyFilters();
    });
});
const toggleTheme = document.getElementById("toggleTheme");

toggleTheme.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});
const loader = document.getElementById("loader");

// INICIAR
fetchPokemon();