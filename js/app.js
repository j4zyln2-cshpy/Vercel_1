const gamesGrid = document.getElementById('gamesGrid');
const searchInput = document.getElementById('searchInput');

function displayGames(gamesList) {
    gamesGrid.innerHTML = '';

    if(gamesList.length === 0) {
        gamesGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding:2rem;">
           <p style="font-size: 1.2rem; color: #888">No se encontraron juegos con esa búsqueda</p>
        </div>
    `;
    return;
    }

    gamesList.forEach(game => {
        const card = document.createElement('article');
        card.classList.add('card');

        card.innerHTML = `
        <div class="card-info">
             <h3>${game.title}</h3>
             <span class="platform">${game.platform} (${game.year}) </span>
             <p>${game.description}</p>
        </div> 
        `;

        gamesGrid.appendChild(card);
    });
}

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();

    const filteredGames = GAMES_DATABASE.filter(game => {
        return game.title.toLowerCase().includes(searchTerm) ||
               game.platform.toLowerCase().includes(searchTerm) ||
               game.category.toLowerCase().includes(searchTerm) ||
               game.year.toString().includes(searchTerm);
    });

    displayGames(filteredGames);
});

document.addEventListener('DOMContentLoaded', () => {
    displayGames(GAMES_DATABASE);
})