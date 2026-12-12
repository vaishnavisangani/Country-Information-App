
async function searchCountry() {
    const country = document.getElementById("countryInput").value.trim();
    const result = document.getElementById("result");

    if (!country) {
        result.innerHTML = '<p class="error">Please enter a country name.</p>';
        return;
    }

    result.innerHTML = "<p>Loading...</p>";

    try {
        const url = `https://api.restcountries.com/countries/v5/names.common/${encodeURIComponent(country)}`;

        const response = await fetch(url, {
            headers: {
                Authorization: "Bearer rc_live_f01c3f54a11b47a499596730da14c44e"
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.errors?.[0]?.message || "Country not found");
        }

        const c = data.data.objects[0];

        if (!c) {
            throw new Error("Country not found");
        }

        const currency = c.currencies
            ? Object.values(c.currencies).map(x => x.name).join(", ")
            : "Not available";

        const languages = c.languages
            ? Object.values(c.languages).map(x => typeof x === "string" ? x : x.name).join(", ")
            : "Not available";

        result.innerHTML = `
            <div class="country-card">
                <img src="https://flags.restcountries.com/v5/w320/${c.codes.alpha_2.toLowerCase()}.png" alt="Country Flag">
                <h2>${c.flag?.emoji || ""} ${c.names.common}</h2>
                <h3>${c.names.official}</h3>
                <p><strong>Capital:</strong> ${c.capitals?.map(x => x.name).join(", ") || "Not available"}</p>
                <p><strong>Population:</strong> ${c.population?.toLocaleString() || "Not available"}</p>
                <p><strong>Region:</strong> ${c.region || "Not available"}</p>
                <p><strong>Currency:</strong> ${currency}</p>
                <p><strong>Languages:</strong> ${languages}</p>
            </div>
        `;
    } catch (error) {
        result.innerHTML = `<p class="error">${error.message}</p>`;
        console.error(error);
    }
}

document.getElementById("countryInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchCountry();
    }
});
