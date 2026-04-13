const clubId = 12;
const page = 7;

async function fetchMatches() {
    try {
        const response = await fetch(`http://localhost:3001/games/all-games?pages=2,3,4&limit=10`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching match:', error);
        return [];
    }
}

async function renderMatches() {
    const matches = await fetchMatches();
    const container = document.getElementById('matches-container');

    const swiperContainer = document.createElement('div');
    swiperContainer.classList.add('swiper-container');

    const swiperWrapper = document.createElement('div');
    swiperWrapper.classList.add('swiper-wrapper');

    matches.forEach(match => {
        const matchSlide = document.createElement('div');
        matchSlide.classList.add('swiper-slide');

        const matchCard = document.createElement('div');
        matchCard.classList.add('game-event-card');

        const row = document.createElement('div');
        row.classList.add('row');

        const homeTeamCol = document.createElement('div');
        homeTeamCol.classList.add('col-5', 'text-right');

        const homeTeamLogo = document.createElement('div');
        homeTeamLogo.classList.add('team-logo');
        const homeTeamLogoImg = document.createElement('img');
        homeTeamLogoImg.id = 'home-team-logo';
        const imageUrl = `https://tmssl.akamaized.net/images/wappen/head/${match.home_club_id}.png`;
        homeTeamLogoImg.src = imageUrl;
        homeTeamLogoImg.alt = 'Home Team Logo';
        homeTeamLogoImg.classList.add('img-fluid');
        homeTeamLogo.appendChild(homeTeamLogoImg);

        const homeTeamName = document.createElement('div');
        homeTeamName.classList.add('team-name');
        homeTeamName.id = 'home-team-name';
        homeTeamName.textContent = match.home_club_name;

        homeTeamCol.appendChild(homeTeamLogo);
        homeTeamCol.appendChild(homeTeamName);

        const resultCol = document.createElement('div');
        resultCol.classList.add('col-2', 'text-center', 'd-flex', 'align-items-center', 'justify-content-center');

        const result = document.createElement('div');
        result.classList.add('result');
        result.id = 'result';
        result.textContent = `${match.home_team_score}-${match.away_team_score}`;

        resultCol.appendChild(result);

        const awayTeamCol = document.createElement('div');
        awayTeamCol.classList.add('col-5', 'text-left');

        const awayTeamLogo = document.createElement('div');
        awayTeamLogo.classList.add('team-logo');
        const awayTeamLogoImg = document.createElement('img');
        awayTeamLogoImg.id = 'away-team-logo';
        const awayImageUrl = `https://tmssl.akamaized.net/images/wappen/head/${match.away_club_id}.png`;
        awayTeamLogoImg.src = awayImageUrl;
        awayTeamLogoImg.alt = 'Away Team Logo';
        awayTeamLogoImg.classList.add('img-fluid');
        awayTeamLogo.appendChild(awayTeamLogoImg);

        const awayTeamName = document.createElement('div');
        awayTeamName.classList.add('team-name');
        awayTeamName.id = 'away-team-name';
        awayTeamName.textContent = match.away_club_name;

        awayTeamCol.appendChild(awayTeamLogo);
        awayTeamCol.appendChild(awayTeamName);

        row.appendChild(homeTeamCol);
        row.appendChild(resultCol);
        row.appendChild(awayTeamCol);

        matchCard.appendChild(row);
        matchSlide.appendChild(matchCard);
        swiperWrapper.appendChild(matchSlide);
    });

    swiperContainer.appendChild(swiperWrapper);
    container.appendChild(swiperContainer);

    new Swiper('.swiper-container', {
        slidesPerView: 3,
        spaceBetween: 25,
        loop: true,
        centeredSlides: true,
        grabCursor: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        }
    });
}

renderMatches();
document.addEventListener('DOMContentLoaded', init);