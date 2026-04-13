console.log('Valore:', value);

let currentPage = 1;
let loadingMoreMatches = false;

document.addEventListener('DOMContentLoaded', function () {
    var competition_id = value.toLowerCase();
    var logoElement = document.querySelector('.logo');
    if (logoElement) {
        var imageUrl = 'https://tmssl.akamaized.net/images/logo/header/' + competition_id + '.png';
        console.log('URL dell\'immagine:', imageUrl);
        logoElement.style.backgroundImage = 'url(' + imageUrl + ')';
    } else {
        console.error('Elemento con classe "logo" non trovato');
    }
});

document.addEventListener('DOMContentLoaded', async function () {
    const clubsContainer = document.getElementById('clubsContainer');

    try {
        const response = await fetch(`http://localhost:3001/games/clubsByCompetitionID/${value}`);
        const clubs = await response.json();
        clubsContainer.innerHTML = ''; // Clear the container before adding new elements

        for (const club of clubs) {
            try {
                const checkResponse = await fetch(`http://localhost:8082/clubs/checkClubExists?club_id=${club.club_id}`);
                const checkData = await checkResponse.text(); // Parse the response as text

                if (checkData === "Club exists") {
                    const imageUrl = `https://tmssl.akamaized.net/images/wappen/head/${club.club_id}.png`;
                    const card = document.createElement('div');
                    card.classList.add('col-lg-3', 'col-md-6', 'mb-4');
                    card.innerHTML = `
                        <a href="/club/${club.club_id}" style="text-decoration: none; color: inherit;">
                            <div class="card-hover card card-blue bg-gradient h-100">
                                <img src="${imageUrl}" class="img-fluid" alt="${club.name}" style="width: 25%; margin-left: auto; margin-right: auto;">
                                <div class="card-body">
                                    <h5 class="card-title" style="text-align: center">${club.name}</h5>
                                </div>
                            </div>
                        </a>
                    `;
                    clubsContainer.appendChild(card);
                }
            } catch (error) {
                console.error(`Error checking club ${club.club_id}:`, error);
            }
        }
    } catch (error) {
        console.error('Error:', error);
    }
});

async function fetchMatchDetails(page) {
    if (loadingMoreMatches) return;
    loadingMoreMatches = true;

    console.log('Fetching match details...');

    const url = `http://localhost:3001/games/gamesLastPagComp/${page}/`+ value;

    const loading = document.createElement('div');
    loading.classList.add('swiper-slide', 'loading');
    loading.innerHTML = '<p>Loading...</p>';
    document.getElementById('MatchContainer').appendChild(loading);

    try {
        const response = await fetch(url);
        console.log('Response received:', response);
        const matches = await response.json();
        loading.remove();

        if (matches.length === 0) {
            console.log('No more matches to load');
            return;
        }

        for (const match of matches) {
            const card = document.createElement('div');
            card.classList.add('swiper-slide');

            const competitionName = await fetchCompetitionDetails(match.competition_id);
            const homeTeamName = await fetchClubDetails(match.home_club_id);
            const awayTeamName = await fetchClubDetails(match.away_club_id);

            if (match.date && new Date(match.date).getTime() > 0) {
                const dateFormatted = new Date(match.date).toLocaleDateString('it-IT', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric'
                });

                card.innerHTML = `
                    <a href="/match/${match.game_id}" class="text-decoration-none text-dark">
                        <div class="card h-100 match-card mx-3">
                            <div class="card-body">
                                <div class="d-flex justify-content-between">
                                    <span>${competitionName}</span>
                                    <span>${dateFormatted}</span>
                                </div>
                                <div class="d-flex justify-content-around align-items-center my-3">
                                    <div>
                                        <img src="https://tmssl.akamaized.net/images/wappen/head/${match.home_club_id}.png" class="team-logo" alt="Home Team">
                                        <div class="team-name" title="${homeTeamName}">${homeTeamName}</div>
                                    </div>
                                    <div class="score">${match.aggregate}</div>
                                    <div>
                                        <img src="https://tmssl.akamaized.net/images/wappen/head/${match.away_club_id}.png" class="team-logo" alt="Away Team">
                                        <div class="team-name" title="${awayTeamName}">${awayTeamName}</div>
                                    </div>
                                </div>
                                <div class="mt-3">${match.stadium}</div>
                            </div>
                        </div>
                    </a>
                `;
                document.getElementById('MatchContainer').appendChild(card);
            }
        }

        // Increment the current page
        currentPage++;
    } catch (error) {
        console.error(error);
    } finally {
        loadingMoreMatches = false;
    }
}
async function fetchCompetitionDetails(competitionId) {
    const url = `http://localhost:8082/competitions/findByCompetitionId?competitionId=${competitionId}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        const competitionName = data.name;
        return competitionName.replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase()).replace('-', ' ');
    } catch (error) {
        console.error(error);
        return 'Error fetching competition name';
    }
}

async function fetchClubDetails(clubId) {
    const url = `http://localhost:8082/clubs/findNameById?id=${clubId}`;
    try {
        const response = await fetch(url);
        const clubName = await response.text();
        return clubName || 'Club Name Not Available';
    } catch (error) {
        console.error(error);
        return 'Error fetching club name';
    }
}

function initSwiper() {
    const swiper = new Swiper('.mySwiper', {
        slidesPerView: 3,
        spaceBetween: 25,
        loop: true,
        centeredSlide: true,
        fade: true,
        grabCursor: true,
        breakpoints: {
            576: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 3,
            },
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        on: {
            reachEnd: () => {
                fetchMatchDetails(currentPage);
            },
        },
    });
}


fetchMatchDetails(currentPage).then(() => {
    initSwiper();
});
