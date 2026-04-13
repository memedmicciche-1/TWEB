let page = 1;
let myChart;
const colors = ['rgba(176,222,255,0.52)', '#28a745', '#333333', '#c3e6cb', '#dc3545', '#6c757d'];
const AppearanceContainer = document.getElementById('AppearanceContainer');
const ctx = document.getElementById("valuationChart").getContext("2d");

/**
 * Creates a line chart displaying market value over time.
 * Uses library Chart.js
 * @param {Array} data - The data points to be displayed on the chart.
 */
function createChart(data) {
    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(d => d.date),
            datasets: [{
                backgroundColor: 'transparent',
                borderColor: colors[0],
                borderWidth: 4,
                pointBackgroundColor: colors[0],
                label: "Market Value Over Time (€)",
                data: data.map(d => d.marketValueInEur)
            }]
        },
        options: {
            plugins: {
                tooltip: {
                    callbacks: {
                        label: (tooltipItem) => {
                            return `Market Value: €${tooltipItem.formattedValue}`;
                        }
                    },
                },
            },
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: 'month'
                    }
                }
            },
            legend: {
                display: false,
                labels: {
                    font: {
                        family: "'Lexend', 'Helvetica Neue'",
                        size: 11
                    }
                }
            },
            responsive: true,
            elements: {
                point: {
                    hitRadius: 5
                }
            },
            layout: {
                padding: {
                    top: 20,
                    right: 20,
                    bottom: 25,
                    left: 20
                }
            }
        }
    });
}

/**
 * Fetches the name of a competition or club by its ID,
 * from the Spring Boot Server connected to PostgreSQL.
 *
 * @param {number} id - The ID of the competition or club.
 * @param {string} type - The type of entity ('competitions' or 'clubs').
 * @returns {Promise<string>} The name of the competition or club.
 */
async function fetchName(id, type) {
    try {
        let url = `http://localhost:8082/${type}/findNameById?id=${id}`;
        const response = await fetch(url);
        const name = await response.text();
        return name.replace(/-/g, ' ').toUpperCase();
    } catch (error) {
        console.error(error);
        return "Competition Not Found";
    }
}

/**
 * Fetches the opponent's club ID given a game,
 * from the express server connected to MongoDB.
 *
 * @param {number} game_id - The ID of the game.
 * @param {number} club_id - The ID of the own club.
 * @returns {Promise<string>} The opponent's club ID.
 */
async function fetchOpponent(game_id, club_id) {
    try {
        let url = `http://localhost:3001/club-games/clubOpponent/${game_id}/${club_id}`;
        const response = await fetch(url);
        const oppArray = await response.json();
        const opp = oppArray[0];

        return opp.opponent_id;
    } catch (error) {
        console.error(error);
        return "Competition Not Found";
    }
}

/**
 * Fetches appearance data and updates the appearance container with new cards.
 */
async function fetchAppearance() {
    console.log('Fetching appearances...');

    const url = 'http://localhost:3001/appearances/appearances/' + value + '/' + page;

    const loading = document.createElement('div');
    loading.innerHTML = '<p>loading...</p>';
    AppearanceContainer.appendChild(loading);

    try {
        const response = await fetch(url);
        console.log('Response received:', response);
        const appearances = await response.json();
        loading.style.display = 'none';

        let chain = Promise.resolve();
        appearances.forEach(appearance => {
            chain = chain.then(async () => {
                const card = document.createElement('div');
                card.classList.add('col-lg-6', 'mb-3', 'appearance-card', 'center-txt');

                let competitionName = await fetchName(appearance.competition_id.toString(), 'competitions');
                let clubName = await fetchName(appearance.player_club_id, 'clubs');
                let opponentId = await fetchOpponent(appearance.game_id, appearance.player_club_id);
                let opponentName = await fetchName(opponentId, 'clubs');

                if (appearance.date && new Date(appearance.date).getTime() > 0) {
                    let dateFormatted = new Date(appearance.date).toLocaleDateString('en-US', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                    });

                    card.innerHTML = `
                        <div class="card h-100">
                            <div class="card-body">
                                <h5 class="bg-color">🗓️ ${dateFormatted}</h5>
                                <div class="row">
                                    <div class="col center-txt">Own Club:</div>
                                    <div class="col center-txt">Opponent:</div>
                                </div>
                                <div class="row">
                                    <div class="col center-txt club-name">${clubName}</div>
                                    <div class="col center-txt club-name">${opponentName}</div>
                                </div>
                                <div class="row">
                                    <div class="col center-txt">
                                        <a href="/club/${appearance.player_club_id}">
                                            <img src="https://tmssl.akamaized.net/images/wappen/head/${appearance.player_club_id}.png" alt="player_club_logo" class="club-img">
                                        </a>
                                    </div>
                                    <div class="col center-txt">
                                        <a href="/club/${opponentId}">
                                            <img src="https://tmssl.akamaized.net/images/wappen/head/${opponentId}.png" alt="player_club_logo" class="club-img">
                                        </a>
                                    </div>
                                </div>
                                <p><b>Competition:</b> <a href="/competition/${appearance.competition_id}">${competitionName}</a></p>
                                <p><b>Minutes Played:</b> ${appearance.minutes_played}</p>
                                <div class="row">
                                    <div class="col"><b>Goals:</b> ${appearance.goals ? appearance.goals + ' 🥅' : appearance.goals}</div>
                                    <div class="col"><b>Red cards:</b> ${appearance.red_cards ? appearance.red_cards + '🟥' : appearance.red_cards}</div>
                                </div>
                                <div class="row">
                                    <div class="col"><b>Assists:</b> ${appearance.assists ? appearance.assists + ' ⚽️' : appearance.assists}</div>
                                    <div class="col"><b>Yellow cards:</b> ${appearance.yellow_cards ? appearance.yellow_cards + ' 🟨' : appearance.yellow_cards}</div>
                                </div>
                            </div>
                        </div>
                    `;
                    AppearanceContainer.appendChild(card);
                }
            });
        });
    } catch (error) {
        console.error(error);
    }
}

/**
 * Event listener for the load more button to fetch and show more appearances.
 */
loadMoreButtonEvent.addEventListener('click', () => {
    page++;
    fetchAppearance();
});

/**
 * Initializes the chart and fetches appearance data when the document is loaded.
 */
document.addEventListener('DOMContentLoaded', () => {
    createChart(valuationData);
    fetchAppearance();

    window.addEventListener('resize', () => {
        createChart(valuationData);
    });
});
