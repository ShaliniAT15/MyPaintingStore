document.addEventListener('DOMContentLoaded', function () {

    const galleryContainer = document.getElementById('paintingGallery');
    const adminLoginSection = document.getElementById('adminLogin');
    const adminPanelSection = document.getElementById('adminPanel');
    const loginForm = document.getElementById('loginForm');
    const uploadForm = document.getElementById('uploadForm');
    const adminAccessBtn = document.getElementById('adminAccess');
    const closeLoginBtn = document.getElementById('closeLogin');
    const logoutBtn = document.getElementById('logoutBtn');

    let paintingsData = [];

    // ==============================
    // Load Paintings (JSON + localStorage)
    // ==============================
    async function loadPaintings() {
        try {
            const response = await fetch('paintings.json');
            const jsonData = await response.json();

            // Load locally added paintings (if any)
            const localPaintings = JSON.parse(localStorage.getItem('localPaintings')) || [];

            paintingsData = [...jsonData, ...localPaintings];

            renderGallery(paintingsData);
        } catch (error) {
            console.error("Error loading paintings:", error);
        }
    }

    // ==============================
    // Render Gallery
    // ==============================
    function renderGallery(paintings) {
        galleryContainer.innerHTML = '';

        paintings.forEach(painting => {
            const paintingElement = document.createElement('div');
            paintingElement.className = 'gallery-item bg-white rounded-lg overflow-hidden fade-in';

            paintingElement.innerHTML = `
                <div class="image-container">
                    <img src="${painting.image}" 
                         alt="${painting.title}" 
                         class="gallery-image w-full h-64 object-cover">
                </div>
                <div class="p-4">
                    <h3 class="font-semibold text-lg mb-2">${painting.title}</h3>
                    <div class="flex justify-between items-center mb-2">
                        <span class="text-gray-600">Size: ${painting.size}</span>
                        <span class="font-bold text-purple-600">${painting.price}</span>
                    </div>
                    <p class="text-sm text-gray-500 mb-4">
                        Delivery: Pan India • 10-12 days
                    </p>
                    <a href="${painting.instagramLink}" 
                       target="_blank" 
                       class="instagram-btn text-white text-center block py-2 rounded-md">
                        <i class="fab fa-instagram mr-2"></i> DM to Purchase
                    </a>
                </div>
            `;

            galleryContainer.appendChild(paintingElement);
        });
    }

    // ==============================
    // Admin Login
    // ==============================
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        if (isLoggedIn) {
            adminPanelSection.classList.add('active');
        }
    }

    adminAccessBtn.addEventListener('click', () => {
        adminLoginSection.classList.remove('hidden');
    });

    closeLoginBtn.addEventListener('click', () => {
        adminLoginSection.classList.add('hidden');
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username === 'admin' && password === 'password') {
            localStorage.setItem('isLoggedIn', 'true');
            adminLoginSection.classList.add('hidden');
            adminPanelSection.classList.add('active');
        } else {
            alert('Invalid credentials');
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.setItem('isLoggedIn', 'false');
        adminPanelSection.classList.remove('active');
    });

    // ==============================
    // Add New Painting (Stored in localStorage)
    // ==============================
    uploadForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const title = document.getElementById('paintingTitle').value;
        const size = document.querySelector('input[name="size"]:checked').value;
        const instagramLink = document.getElementById('instagramLink').value;
        const imageFile = document.getElementById('paintingImage').files[0];

        if (!imageFile) {
            alert("Please select an image.");
            return;
        }

        // Convert image to base64 (since no backend upload)
        const reader = new FileReader();

        reader.onload = function () {

            let price;
            switch (size) {
                case '8×10': price = '₹700'; break;
                case '8×12': price = '₹900'; break;
                case '10×12': price = '₹1150'; break;
            }

            const newPainting = {
                id: Date.now(),
                title,
                image: reader.result, // base64 image
                size,
                price,
                instagramLink
            };

            const existing = JSON.parse(localStorage.getItem('localPaintings')) || [];
            existing.push(newPainting);

            localStorage.setItem('localPaintings', JSON.stringify(existing));

            loadPaintings();
            uploadForm.reset();
            alert("Painting added locally (GitHub Pages static mode)");
        };

        reader.readAsDataURL(imageFile);
    });

    checkLoginStatus();
    loadPaintings();
});
