async function fetchCompetitions() {
    try {
        const response = await fetch('http://localhost:8082/competitions/all');
        return response.data = await response.json();
    } catch (error) {
        console.error('Error fetching competitions:', error);
        return [];
    }
}

function groupByCountry(competitions) {
    return competitions.reduce((acc, comp) => {
        const countryName = comp.country_name || "Other Competitions";
        if (!acc[countryName]) {
            acc[countryName] = [];
        }
        acc[countryName].push(comp);
        return acc;
    }, {});
}
function formatCompetitionName(name) {
    const nameWithoutHyphens = name.replace(/-/g, ' ');
    const capitalizedName = nameWithoutHyphens.replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase());
    return capitalizedName;
}

async function init() {
    const competitions = await fetchCompetitions();
    const groupedByCountry = groupByCountry(competitions);
    const container = document.getElementById('competitions-container');

    for (const [country, comps] of Object.entries(groupedByCountry)) {
        const nationDiv = document.createElement('div');
        nationDiv.classList.add('nation');

        const title = document.createElement('h2');
        title.textContent = country;
        nationDiv.appendChild(title);

        const containerCarousel = document.createElement('div');
        containerCarousel.classList.add('swiper-container');

        const carouselWrapper = document.createElement('div');
        carouselWrapper.classList.add('swiper-wrapper');

        comps.forEach(comp => {
            const compSlide = document.createElement('div');
            compSlide.classList.add('swiper-slide', 'card');

            const link = document.createElement('a');
            link.href = `/competition/${comp.competition_id}`;

            const img = document.createElement('img');
            img.src = `https://tmssl.akamaized.net/images/logo/header/${comp.competition_id.toLowerCase()}.png`;
            img.alt = comp.name;

            const formattedName = formatCompetitionName(comp.name);
            const compName = document.createElement('p');
            compName.textContent = formattedName;

            link.appendChild(img);
            compSlide.appendChild(link);
            compSlide.appendChild(compName);
            carouselWrapper.appendChild(compSlide);
        });

        container.appendChild(nationDiv);
        nationDiv.appendChild(containerCarousel);
        containerCarousel.appendChild(carouselWrapper);

        new Swiper(containerCarousel, {
            slidesPerView: 3,
            spaceBetween: 25,
            loop: true,
            centeredSlide: true,
            fade: true,
            grabCursor: true,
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

}
document.addEventListener('DOMContentLoaded', init);



