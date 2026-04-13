document.addEventListener('DOMContentLoaded', () => {
    // Verileri LocalStorage'dan Çek
    let restaurants = JSON.parse(localStorage.getItem('restaurants')) || [
        { id: 1, name: "Crab Cafe & Burger", cat: "Burger", min: 150 },
        { id: 2, name: "Pizza Venedik", cat: "Pizza", min: 250 }
    ];

    const grid = document.getElementById('restaurantGrid');
    const countText = document.getElementById('resultCount');

    function renderUI(data) {
        if (!grid) return;
        grid.innerHTML = "";
        countText.innerText = `${data.length} sonuç bulundu`;

        data.forEach(res => {
            const image = res.img || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500";
            grid.innerHTML += `
                <div class="card">
                    <img src="${image}" alt="${res.name}">
                    <div class="card-info">
                        <h3>${res.name}</h3>
                        <p>${res.cat}</p>
                        <span>30-40 dk • Min. ${res.min} TL</span>
                    </div>
                </div>`;
        });
    }

    // Modal Kontrolleri
    const modal = document.getElementById('loginModal');
    const loginBtn = document.getElementById('loginBtn');
    const closeBtn = document.querySelector('.close-modal');

    if(loginBtn) loginBtn.onclick = () => modal.style.display = 'flex';
    if(closeBtn) closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if(e.target == modal) modal.style.display = 'none'; }

    // Giriş Mantığı
    const loginForm = document.getElementById('loginForm');
    if(loginForm) {
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            const type = document.getElementById('loginType').value;
            const email = document.getElementById('userEmail').value;
            const pass = document.getElementById('userPass').value;

            if (type === "admin" && email === "admin@lezzet.com" && pass === "admin123") {
                window.location.href = "admin.html";
            } else if (type === "user") {
                alert("Müşteri girişi başarılı!");
                modal.style.display = 'none';
            } else {
                alert("Bilgiler hatalı!");
            }
        };
    }

    renderUI(restaurants);

    // Filtreleme
    window.filterByCategory = (category) => {
        const filtered = category === 'all' ? restaurants : restaurants.filter(r => r.cat.toLowerCase() === category.toLowerCase());
        renderUI(filtered);
    };
});