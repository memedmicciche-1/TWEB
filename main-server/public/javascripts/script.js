
$(document).ready(function() {
    let page = 10;
    let limit = 500;

    function loadGames(page, limit) {
        axios.get(`http://localhost:3000/all-games?page=${page}&limit=${limit}`)
            .then(function(response) {
                const data = response.data.combinedData;
                const tableBody = $('#match-table tbody');
                data.forEach(function(game) {
                    let homeClubImageUrl = `https://tmssl.akamaized.net/images/wappen/head/${game.home_club_id}.png`;
                    let awayClubImageUrl = `https://tmssl.akamaized.net/images/wappen/head/${game.away_club_id}.png`;
                    const row = `<tr>
                        <td>${game.country_name}</td>
                        <td>${game.name}</td>    
                        <td><img src="${homeClubImageUrl}" class="img-fluid img-thumbnail" width="70" height="70"></td>            
                        <td>${game.home_club_name}</td>
                        <td>${game.aggregate}</td>
                        <td>${game.away_club_name}</td>
                        <td><img src="${awayClubImageUrl}" class="img-fluid img-thumbnail" width="70" height="70"></td>            
                        <td>${game.date}</td>
                    </tr>`;
                    tableBody.append(row);
                });
                // Re-initialize DataTable or update it
                $('#match-table').DataTable().draw();
            })
            .catch(function(error) {
                console.error('Error fetching the games:', error);
            });
    }

    // Initial load
    loadGames(page, limit);
});

/*carousel home page*/
const cards = document.querySelectorAll('.card');


const firstPageLink = document.querySelector('.pagination li:nth-child(1) a');
const secondPageLink = document.querySelector('.pagination li:nth-child(2) a');


showFirstCards();


firstPageLink.addEventListener('click', showFirstCards);
secondPageLink.addEventListener('click', showSecondCards);

function showFirstCards() {
    cards.forEach(card => {
        card.style.display = 'none';
    });

    for (let i = 0; i < 8; i++) {
        cards[i].style.display = 'block';
    }
}

function showSecondCards() {
    for (let i = 0; i < 8; i++) {
        cards[i].style.display = 'none';
    }

    for (let i = 8; i < 16; i++) {
        cards[i].style.display = 'block';
    }
}

