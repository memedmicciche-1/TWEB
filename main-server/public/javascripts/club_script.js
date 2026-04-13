let myChart;
/**
 * Default options for Chart.js charts.
 */
const chartOptions = {
    scales: {
        x: {
            type: 'time',
            time: {unit: 'year'}
        }
    },
    legend: {
        display: false,
        labels: {font: {family: "'Lexend', 'Helvetica Neue'", size: 11}}
    },
    responsive: true,
    elements: {point: {hitRadius: 5}},
    layout: {
        padding: {top: 20, right: 20, bottom: 25, left: 20}
    }
};

/**
 * Prepares chart data by aggregating goals by year.
 * @param {Array} data - Array of data objects.
 * @returns {Object} Object containing labels (years) and goals arrays.
 */
function prepareChartData(data) {
    data.sort((a, b) => new Date(a._id.date) - new Date(b._id.date));
    const yearlyGoals = {};
    data.forEach(item => {
        const year = new Date(item._id.date).getFullYear();
        yearlyGoals[year] = (yearlyGoals[year] || 0) + item.goals;
    });
    return {labels: Object.keys(yearlyGoals), goals: Object.values(yearlyGoals)};
}

/**
 * Creates or updates a Chart.js line chart for scored and conceded goals.
 * @param {Array} data - Array of scored goal data.
 * @param {Array} dataConceded - Array of conceded goal data.
 */
function createClubChart(data, dataConceded) {
    if (myChart) {
        myChart.destroy();
    }

    const chartData = prepareChartData(data);
    const chartDataConceded = prepareChartData(dataConceded);

    myChart = new Chart(document.getElementById("clubChart").getContext("2d"), {
        type: 'line',
        data: {
            labels: chartData.labels,
            datasets: [
                {
                    label: 'Scored Goals',
                    data: chartData.goals,
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1,
                    fill: true
                },
                {
                    label: 'Conceded Goals',
                    data: chartDataConceded.goals,
                    backgroundColor: 'rgba(192,75,102,0.2)',
                    borderColor: 'rgb(192,75,102)',
                    borderWidth: 1,
                    fill: true
                }
            ]
        },
        options: chartOptions
    });
}

console.log('Valore:', value);

document.addEventListener('DOMContentLoaded', function() {
    createClubChart(clubChartData, clubChartConceded);
    var club_id = value;
    var logoElement = document.querySelector('.logo');
    if (logoElement) {
        var imageUrl = 'https://tmssl.akamaized.net/images/wappen/head/' + club_id + '.png';
        console.log('URL dell\'immagine:', imageUrl);
        logoElement.style.backgroundImage = 'url(' + imageUrl + ')';
    } else {
        console.error('Elemento con classe "logo" non trovato');
    }

    window.addEventListener('resize', () => {
        createClubChart(clubChartData, clubChartConceded);
    });
});

function fetchPlayers() {
    console.log('Fetching players...');
    const url = 'http://localhost:8082/player/by-current-club-id?currentClubId=' + value;
    fetch(url)
        .then(response => response.json())
        .then(players => {
            const swiperWrapper = document.createElement('div');
            swiperWrapper.classList.add('swiper-wrapper');

            players.forEach(player => {
                const swiperSlide = document.createElement('div');
                swiperSlide.classList.add('swiper-slide', 'player'); // Aggiungi la classe 'player'
                swiperSlide.innerHTML = `
                    <div class="player-card">
                        <a href="http://localhost:3000/player?id=${player.player_id}" style="text-decoration: none; color: inherit;">
                            <div class="card">
                                <img src="${player.image_url}" class="img-fluid card-img-top" alt="${player.name}">
                                <div class="card-body">
                                    <h5 class="team-name text-center">${player.name}</h5>
                                </div>
                            </div>
                        </a>
                    </div>
                `;
                swiperWrapper.appendChild(swiperSlide);
            });

            const swiperContainer = document.getElementById('playesContainer');
            swiperContainer.innerHTML = `
                <div id="playerSwiper" class="swiper">
                    <div class="swiper-wrapper">
                        ${swiperWrapper.innerHTML}
                    </div>
                    <!-- Add Navigation -->
                    <div class="swiper-button-prev"></div>
                    <div class="swiper-button-next"></div>
                </div>
            `;


            new Swiper('#playerSwiper', {
                slidesPerView: 'auto',
                spaceBetween: 10,
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    1600:{
                        slidesPerView: 4,
                        spaceBetween: 5,

                    },
                    1435: {
                        slidesPerView: 3,
                        spaceBetween: 5,
                    },
                    1091: {
                        slidesPerView: 3,
                        spaceBetween: 5,
                    },
                    804: {
                        slidesPerView:2,
                        spaceBetween: 5,
                    },
                    526: {
                        slidesPerView: 1,
                        spaceBetween: 5,
                    }
                }
            });
        })
        .catch(error => console.error(error));
}

fetchPlayers();


let currentPage = 1;
let loadingMoreMatches = false;

async function fetchMatchDetails(page) {
    if (loadingMoreMatches) return;
    loadingMoreMatches = true;

    console.log('Fetching match details...');

    const url = `http://localhost:3001/games/gamesLastPag/${page}/`+value;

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
function fetchPlayerName(playerId) {
    if (!playerId) {
        return Promise.resolve('');
    }

    const url = `http://localhost:8082/player/findById_Name/${playerId}`;
    return fetch(url)
        .then(response => {
            if (response.ok) {
                return response.text();
            } else {
                throw new Error('Player not found');
            }
        })
        .catch(error => {
            console.error(error);
            return '';
        });
}

function initSwiper() {
    const swiper = new Swiper('.mySwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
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

let page_game = 1;


function fetchGames() {
    console.log('Fetching games...');
    const url = 'http://localhost:3001/club-games/clubgames/' + value + '/' + page_game;

    fetch(url)
        .then(response => {
            console.log('Response received:', response);
            return response.json();
        })
        .then(games => {
            games.forEach(game => {
                const card = document.createElement('div');
                card.classList.add('col-lg-3', 'col-md-6', 'mb-3', 'game-card');
                const resultColor = game.is_win ? 'bg-success' : 'bg-danger';
                card.innerHTML = `
                    <div class="card h-100 ${resultColor} text-white">
                        <div class="card-body">
                            <p class="card-text"><strong>Own Goals:</strong> ${game.own_goals}</p>
                            <p class="card-text"><strong>Own Position:</strong> ${game.own_position}</p>
                            <p class="card-text"><strong>Own Manager:</strong> ${game.own_manager_name}</p>
                            <p class="card-text"><strong>Opponent:</strong> ${game.opponent_id}</p>
                            <p class="card-text"><strong>Opponent Goals:</strong> ${game.opponent_goals}</p>
                            <p class="card-text"><strong>Opponent Position:</strong> ${game.opponent_position}</p>
                            <p class="card-text"><strong>Opponent Manager:</strong> ${game.opponent_manager_name}</p>
                            <p class="card-text"><strong>Hosting:</strong> ${game.hosting}</p>
                            <p class="card-text"><strong>Result:</strong> ${game.is_win ? 'Win' : 'Loss'}</p>
                        </div>
                    </div>
                `;
                GameContainer.appendChild(card);
            });
        })
        .catch(error => console.error(error));
}


fetchGames();

const loadMoreGamesButton = document.getElementById('loadMoreGamesButton');
loadMoreGamesButton.addEventListener('click', () => {
    page_game++;
    fetchGames();
});