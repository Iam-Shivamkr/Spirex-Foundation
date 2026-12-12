
const searchForm = document.getElementById("searchForm");
const countryInput = document.getElementById("countryInput");
const countryResult = document.getElementById("countryResult");

let countriesData = null;

// Load country database
async function loadCountries() {

    if (countriesData) return countriesData;

    const urls = [
        "https://cdn.jsdelivr.net/gh/mledoze/countries@master/countries.json",
        "https://raw.githubusercontent.com/mledoze/countries/master/countries.json"
    ];

    for (const url of urls) {
        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to load country data");
            }

            const data = await response.json();

            if (!Array.isArray(data) || !data.length) {
                throw new Error("Invalid country data");
            }

            countriesData = data;
            return countriesData;

        } catch (error) {
            console.error("Source failed:", url, error);
        }
    }

    throw new Error("Unable to connect. Check your internet connection.");
}

// Search country
searchForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const searchValue = countryInput.value.trim().toLowerCase();

    if (!searchValue) return;

    countryResult.innerHTML = `
        <p class="loading">🌍 Loading country information...</p>
    `;

    try {

        const countries = await loadCountries();

        const matches = countries.filter(country => {

            const common = country.name?.common?.toLowerCase() || "";
            const official = country.name?.official?.toLowerCase() || "";

            return common === searchValue || official === searchValue;

        });

        const country = matches[0];

        if (!country) {
            throw new Error("Country not found. Try another name.");
        }

        displayCountry(country);

    } catch (error) {

        countryResult.innerHTML = `
            <div class="error">
                ⚠️ ${escapeHTML(error.message)}
            </div>
        `;

        console.error(error);
    }
});

// Display country information
function displayCountry(country) {

    const name = country.name?.common || "N/A";
    const official = country.name?.official || "N/A";

    const capital = country.capital?.join(", ") || "N/A";

    const population = country.population
        ? country.population.toLocaleString("en-IN")
        : "N/A";

    const region = country.region || "N/A";

    const currency = country.currencies
        ? Object.values(country.currencies)
            .map(item => `${item.name} (${item.symbol || ""})`)
            .join(", ")
        : "N/A";

    const languages = country.languages
        ? Object.values(country.languages).join(", ")
        : "N/A";

    const flagCode = country.cca2?.toLowerCase();
    const flagSources = [];

    if (country.flags?.svg) flagSources.push(country.flags.svg);
    if (country.flags?.png) flagSources.push(country.flags.png);
    if (flagCode) {
        flagSources.push(`https://flagcdn.com/w320/${flagCode}.png`);
        flagSources.push(`https://flagcdn.com/${flagCode}.svg`);
    }

    countryResult.innerHTML = `
        <div class="country-card">

            <div class="country-top">

                <img
                    src="${escapeHTML(flagSources[0] || "")}"
                    alt="${escapeHTML(name)} flag"
                    class="country-flag"
                    loading="lazy"
                >

                <h2>${escapeHTML(name)}</h2>

                <p class="official">
                    ${escapeHTML(official)}
                </p>

                <span class="region">
                    ${escapeHTML(region)}
                </span>

            </div>

            <div class="info-grid">

                <div class="info-item">
                    <p>🏛️ Capital</p>
                    <h3>${escapeHTML(capital)}</h3>
                </div>

                <div class="info-item">
                    <p>👥 Population</p>
                    <h3>${population}</h3>
                </div>

                <div class="info-item">
                    <p>🌎 Region</p>
                    <h3>${escapeHTML(region)}</h3>
                </div>

                <div class="info-item">
                    <p>📍 Subregion</p>
                    <h3>${escapeHTML(country.subregion || "N/A")}</h3>
                </div>

                <div class="info-item">
                    <p>💰 Currency</p>
                    <h3>${escapeHTML(currency)}</h3>
                </div>

                <div class="info-item">
                    <p>🗣️ Languages</p>
                    <h3>${escapeHTML(languages)}</h3>
                </div>

            </div>

        </div>
    `;

    const flagImage = countryResult.querySelector(".country-flag");

    if (flagImage) {
        let sourceIndex = 0;

        flagImage.addEventListener("error", function () {
            sourceIndex += 1;

            if (sourceIndex < flagSources.length) {
                this.src = flagSources[sourceIndex];
            } else {
                this.style.display = "none";
                this.insertAdjacentHTML("afterend", `
                    <span class="flag-fallback" role="img" aria-label="${escapeHTML(name)} flag">
                        ${escapeHTML(country.flag || "🌍")}
                    </span>
                `);
            }
        });
    }
}

// Escape external text before displaying it in HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
