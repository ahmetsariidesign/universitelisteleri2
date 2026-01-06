let allUniversities = [];

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("searchBtn").addEventListener("click", filterUniversities);
    document.getElementById("closeDetail").addEventListener("click", closeModal);
    loadUniversities();
});

async function loadUniversities() {
    const status = document.getElementById("statusMessage");
    status.innerText = "Üniversiteler yükleniyor...";

    try {
        const res = await fetch("https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json");
        const data = await res.json();

       
        allUniversities = data.filter(u => u.country === "Turkiye");

        displayCards(allUniversities);
        status.innerText = "";
    } catch (err) {
        status.innerText = "Veri alınamadı!";
        console.error(err);
    }
}

function displayCards(list) {
    const container = document.getElementById("cardList");
    const counter = document.getElementById("counter");

    container.innerHTML = "";
    counter.innerText = `Toplam: ${list.length}`;

    list.forEach(uni => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h4>${uni.name}</h4>
            <p> ${uni.country}</p>
            <button onclick="openDetail('${encodeURIComponent(uni.name)}')">Detay</button>
        `;

        container.appendChild(card);
    });
}

function filterUniversities() {
    const term = document.getElementById("searchInput").value.toLowerCase();

    const filtered = allUniversities.filter(u =>
        u.name.toLowerCase().includes(term)
    );

    displayCards(filtered);
}

function openDetail(encodedName) {
    const name = decodeURIComponent(encodedName);
    const uni = allUniversities.find(u => u.name === name);

    if (!uni) return;

    document.getElementById("uniName").innerText = uni.name;
    document.getElementById("uniCountry").innerText = uni.country;

    document.getElementById("uniWeb").innerText = uni.web_pages[0] || "Yok";
    document.getElementById("uniWeb").href = uni.web_pages[0] || "#";

    document.getElementById("uniDomain").innerText = uni.domains[0] || "Yok";

    document.getElementById("detailModal").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("detailModal").classList.add("hidden");
}


function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("themeBtn");

    
    body.classList.toggle("dark-mode");

    
    if (body.classList.contains("dark-mode")) {
        btn.innerText = "☀️ Mod";
        localStorage.setItem("theme", "dark"); 
    } else {
        btn.innerText = "🌙 Mod";
        localStorage.setItem("theme", "light"); 
    }
}


document.addEventListener("DOMContentLoaded", () => {
    
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        document.getElementById("themeBtn").innerText = "☀️ Mod";
    }
});