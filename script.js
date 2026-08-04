const audio = document.getElementById('bg-music');
let isPlaying = false;

document.addEventListener('DOMContentLoaded', loadWishes);

function openInvitation() {
    document.getElementById('heroGate').classList.add('open');
    setTimeout(() => {
        document.getElementById('photoCard').style.transform = 'translate(-50%, -80%)';
    }, 400);
    
    audio.play().then(() => {
        isPlaying = true;
    }).catch(() => {
        isPlaying = false;
    });
}

function toggleAudio() {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        audio.play();
        isPlaying = true;
    }
}

const weddingDate = new Date('August 6, 2026 20:00:00').getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = weddingDate - now;

    if (diff > 0) {
        document.getElementById('days').innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
        document.getElementById('hours').innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById('minutes').innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById('seconds').innerText = Math.floor((diff % (1000 * 60)) / 1000);
    }
}, 1000);

function addWish() {
    const nameInput = document.getElementById('guestName');
    const msgInput = document.getElementById('guestMessage');
    const name = nameInput.value.trim();
    const msg = msgInput.value.trim();
    
    if (name && msg) {
        const wish = { name, msg };
        saveWishToStorage(wish);
        renderWish(wish, true);

        nameInput.value = '';
        msgInput.value = '';
    }
}

function renderWish(wish, prepend = false) {
    const wishesList = document.getElementById('wishesList');
    const item = document.createElement('div');
    item.className = 'wish-item';
    item.innerHTML = `<span class="wish-name">${wish.name}</span><div>${wish.msg}</div>`;
    
    if (prepend) {
        wishesList.prepend(item);
    } else {
        wishesList.appendChild(item);
    }
}

function saveWishToStorage(wish) {
    let wishes = JSON.parse(localStorage.getItem('wedding_wishes')) || [];
    wishes.unshift(wish);
    localStorage.setItem('wedding_wishes', JSON.stringify(wishes));
}

function loadWishes() {
    let wishes = JSON.parse(localStorage.getItem('wedding_wishes')) || [];
    wishes.forEach(wish => renderWish(wish));
}