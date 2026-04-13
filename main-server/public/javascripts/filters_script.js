import {defaultValueSelect, formatNetTransferRecord, throttle} from "./filters_utils.js";

let offset = 0;
let scroll = 1;
const limit = 12;
let isFetching = false;

const loading = document.createElement('div');
const nationalitySelect = document.getElementById('nationalitySelect');
const searchInput = document.getElementById('searchInput');
const resetButton = document.getElementById('reset');

const {container, type, HVcontainer} = dataContainer();
const errMessageContainer = document.getElementById('errMessageContainer');

if (type === 'player') {
    const leagueSelect = document.getElementById('leagueSelect');

    leagueSelect.addEventListener('change', () => {
        let url = `http://localhost:8082/competitions/findCompetitionIdByNameOnlyCode?name=${leagueSelect.value}`;
        if (nationalitySelect.value !== '') url += `&countryName=${nationalitySelect.value}`;

        fetch(url)
            .then(response => response.text())
            .then(competitionId => {
                filters.competitionId = competitionId;
                console.log(filters.competitionId);
                console.log("fetching called by leagueselect");
                resetStateAndFetchData();
            })
            .catch(error => {
                console.error(error);
            });
    });

}
// provare a risolvere
if (type === 'club') {
    const leagueSelect = document.getElementById('leagueSelect');
    const nationalitySelect = document.getElementById('nationalitySelect');
    const clubsContainer = document.getElementById('clubsContainer'); // Assuming you have a container to display clubs


    leagueSelect.addEventListener('change', () => {
        let url = `http://localhost:8082/competitions/findCompetitionIdByNameOnlyCode?name=${leagueSelect.value}`;
        if (nationalitySelect.value !== '') url += `&countryName=${nationalitySelect.value}`;

        fetch(url)
            .then(response => response.text())
            .then(competitionId => {
                filters.competitionId = competitionId;
                console.log(filters.competitionId);
                console.log("fetching called by leagueSelect");

                // Fetch clubs by competition ID
                fetch(`http://localhost:3001/games/clubsByCompetitionID/${filters.competitionId}`)
                    .then(response => response.json())
                    .then(clubs => {
                        clubsContainer.innerHTML = ''; // Clear the container before adding new elements
                        deleteAllData()

                        for (const club of clubs) {
                            fetch(`http://localhost:8082/clubs/checkClubExists?club_id=${club.club_id}`)
                                .then(checkResponse => checkResponse.text())
                                .then(data => {
                                    if (data === "Club exists") {
                                        const card = createCard(club);
                                        clubsContainer.appendChild(card);
                                    }
                                    // Ignore "Club does not exist" without logging
                                })
                                .catch(error => {
                                    console.error(`Error checking club ${club.club_id}:`, error);
                                });
                        }
                    })
                    .catch(error => {
                        console.error('Error fetching clubs:', error);
                    });
            })
            .catch(error => {
                console.error(error);
            });
    });

}

function deleteAllData() {
    // Cancellare i dati locali
    offset = 0;
    scroll = 0;
    filters = {};
    errMessageContainer.innerHTML = '';

    console.log('All local data has been deleted.');
}
container.innerHTML = '';

let filters = {
    country: '',
    competitionId: '',
    search: ''
};

nationalitySelect.addEventListener('change', () => {
    filters.country = nationalitySelect.value;
    filters.competitionId = '';
    fetchLabels(`http://localhost:8082/competitions/findByNation?countryName=${filters.country}`, 'leagueSelect');
    resetStateAndFetchData();
    console.log("fetching called by nationalityselect");
});


document.getElementById('clearButton').addEventListener('click', () => {
    searchInput.value = '';
    filters.search = '';
    console.log("fetching called by clear button");
    resetStateAndFetchData();
});

let searchTimeout;
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        filters.search = searchInput.value;
        console.log("fetching called by search input");
        resetStateAndFetchData();
    }, 200); // 200ms debounce delay
});

resetButton.addEventListener('click', () => {
    resetFilters();
});

/**
 * Returns the data container elements based on the page context.
 * @returns {Object} Object containing container, type, and HVcontainer elements.
 */
function dataContainer() {
    const clubsContainer = document.getElementById('clubsContainer');
    const playersContainer = document.getElementById('playersContainer');
    const highestValuedClubsContainer = document.getElementById('highestValuedClubsContainer');
    const highestValuedPlayersContainer = document.getElementById('highestValuedPlayersContainer');

    return clubsContainer ?
        {container: clubsContainer, type: 'club', HVcontainer: highestValuedClubsContainer} :
        {container: playersContainer, type: 'player', HVcontainer: highestValuedPlayersContainer};
}

/**
 * Fetches a given URL for the label values, to update the specified select element.
 * @param {string} url - The URL to fetch labels from.
 * @param {string} selectorId - The ID of the select element to update.
 */
export function fetchLabels(url, selectorId) {
    const select = document.getElementById(selectorId);
    fetch(url)
        .then(response => response.json())
        .then(data => {
            select.innerHTML = '';
            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.text = selectorId === 'leagueSelect' ? '- select league' : '- select nation';
            select.appendChild(defaultOption);

            data.forEach(item => {
                const option = document.createElement('option');
                option.value = item;
                option.text = selectorId === 'leagueSelect' ? item.replace(/-/g, ' ') : item;
                select.appendChild(option);
            });
            filters.competitionId = '';
        })
        .catch(error => console.error('Error:', error));
    resetStateAndFetchData();
}

/**
 * Creates a card element for player or club based on the provided item and number.
 * @param {Object} item - The item data.
 * @param {number|null} number - The optional number to display on the card.
 * @returns {HTMLElement} The created card element.
 */
function createCard(item, number) {
    const url = type === 'club' ? `/club/${item.club_id}` : `/player?id=${item.player_id}`;
    const imageUrl = type === 'club' ? `https://tmssl.akamaized.net/images/wappen/head/${item.club_id}.png` : item.image_url;

    const card = document.createElement('div');
    card.classList.add('col-lg-3', 'col-md-6', 'mb-4');
    card.innerHTML = number ?
        `<a href="${url}" style="text-decoration: none; color: inherit;">
            <div class="card-hover card card-blue bg-gradient h-100" style="max-width: 540px;">
                <div class="row g-0">
                    <h5 class="card-title">${item.name}</h5>
                    <div class="col-md-4">
                        <img src="${imageUrl}" class="img-fluid card-img-top mx-auto" alt="image of ${item.name}" style="width: 95%;">
                    </div>
                    <div class="col-md-4 card-body">
                        <h5 style="color: #98ccda;">#${number}</h5>
                        <h6 class="card-body">
                            ${type === "club" ? formatNetTransferRecord(item.net_transfer_record) : "€" + item.market_value_in_eur.toLocaleString()}
                        </h6>
                    </div>
                </div>
            </div>
        </a>` :
        `<a href="${url}" style="text-decoration: none; color: inherit;">
            <div class="card-hover card card-blue bg-gradient h-100">
                <img src="${imageUrl}" class="img-fluid" alt="${item.name}" style="width: 55%; margin-left: auto; margin-right: auto;">
                <div class="card-body">
                    <h5 class="card-title">${item.name}</h5>
                </div>
            </div>
        </a>`;
    return card;
}

/**
 * Appends card elements to the container based on the provided items.
 * @param {Array} items - The items to create cards for.
 */
function appendCards(items) {
    items.forEach(item => {
        const card = createCard(item, null);
        container.appendChild(card);
    });
}

/**
 * Appends high-value card elements to the HV container based on the provided items.
 * @param {Array} items - The items to create high-value cards for.
 */
function appendHVCards(items) {
    items.forEach((item, index) => {
        const card = createCard(item, index + 1);
        HVcontainer.appendChild(card);
    });
}

/**
 * Fetches and appends the highest valued items to the HV container.
 */
async function fetchHighestValued() {
    console.log('Fetching highest valued...');
    const url = `http://localhost:8082/${type === 'club' ? 'clubs/getHighestValuedClubs' : 'player/getHighestValuedPlayers'}`;
    console.log(`URL: ${url}`);
    fetch(url)
        .then(response => response.json())
        .then(data => {
            appendHVCards(data);
        })
        .catch(error => console.error(error));
}

/**
 * Fetches data based on the current filters and type of data,
 * then appends it to the appropriate container.
 * @param {boolean} [initialFetch=false] - Whether this is the initial fetch.
 */
async function fetchData(initialFetch = false) {
    if (isFetching) return;
    isFetching = true;
    console.log('Fetching ' + type + '...');
    loading.innerHTML = '<p>loading...</p>';
    container.appendChild(loading);

    const params = new URLSearchParams();
    params.append('offset', offset);
    let url = `http://localhost:8082/${type === 'club' ? 'clubs' : 'player'}/filter`;
    Object.keys(filters).forEach(key => {
        if (filters[key]) params.append(key, filters[key]);
    });

    url += '?' + params.toString();
    console.log("FETCHING: " + url);

    fetch(url)
        .then(response => response.json())
        .then(data => {
            loading.innerHTML = '';
            if (initialFetch) offset = 0;
            if (data.length === 0) {
                if (offset === 0) container.innerHTML = '<p>No results found.</p>';
                scroll = 0;
            } else {
                appendCards(data);
                offset += limit;
            }
        })
        .catch(error => {
            errMessageContainer.innerHTML = `<h6 class="text-center" style="color: red">ERROR fetching data: ${error}</h6>`;
        })
        .finally(() => {
            isFetching = false;
        });
}

/**
 * Resets all filters to their default values and fetches data.
 */
export function resetFilters() {
    filters.country = '';
    filters.competitionId = '';
    filters.search = '';
    searchInput.value = '';

    leagueSelect.innerHTML = '';
    fetchLabels(`http://localhost:8082/competitions/findByNation`, 'leagueSelect');

    nationalitySelect.value = '';
    defaultValueSelect(nationalitySelect, '- select nation');

    console.log("fetching called by resetFilters");
    resetStateAndFetchData();
}

/**
 * Resets the state and container, and fetches data based on the current filters.
 */
function resetStateAndFetchData() {
    container.innerHTML = '';
    offset = 0;
    scroll = 1;
    fetchData(true);
}

window.onload = async function () {
    if (type === 'player') {
        defaultValueSelect(leagueSelect, '- select league');
    }
    defaultValueSelect(nationalitySelect, '- select nation');
    await fetchLabels('http://localhost:8082/competitions/names', 'leagueSelect');
    await fetchLabels('http://localhost:8082/competitions/distinct-countries', 'nationalitySelect');
    container.innerHTML = '';
    fetchData();
    fetchHighestValued();

    window.addEventListener('scroll', throttle(() => {
        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = document.documentElement.scrollTop;
        const clientHeight = document.documentElement.clientHeight;
        if (scrollTop + clientHeight >= scrollHeight && scroll === 1) {
            console.log("fetching called by scrolling event");
            fetchData();
        }
    }, 200));
};
