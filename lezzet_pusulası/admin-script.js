document.addEventListener('DOMContentLoaded', () => {
    const addForm = document.getElementById('addRestaurantForm');
    const adminList = document.getElementById('adminResList');
    const totalText = document.getElementById('totalRes');

    // Verileri LocalStorage'dan çek
    let restaurants = JSON.parse(localStorage.getItem('restaurants')) || [];

    function updateUI() {
        adminList.innerHTML = "";
        restaurants.forEach(res => {
            adminList.innerHTML += `
                <div class="admin-item">
                    <div class="res-info">
                        <strong>${res.name}</strong>
                        <p>${res.cat} • Min: ${res.min} TL</p>
                    </div>
                    <button onclick="deleteRes(${res.id})" class="btn-del">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>`;
        });
        if(totalText) totalText.innerText = restaurants.length;
        localStorage.setItem('restaurants', JSON.stringify(restaurants));
    }

    if(addForm) {
        addForm.onsubmit = (e) => {
            e.preventDefault();
            const newRes = {
                id: Date.now(),
                name: document.getElementById('resName').value,
                cat: document.getElementById('resCat').value, // Kullanıcının yazdığı metni alır
                min: document.getElementById('resMin').value
            };
            restaurants.push(newRes);
            updateUI();
            addForm.reset();
            alert("Restoran başarıyla eklendi!");
        };
    }

    window.deleteRes = (id) => {
        if(confirm("Silmek istediğinize emin misiniz?")) {
            restaurants = restaurants.filter(r => r.id !== id);
            updateUI();
        }
    };

    updateUI();
});
