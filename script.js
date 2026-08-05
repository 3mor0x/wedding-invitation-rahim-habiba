// 1. تهيئة الفايربيس بقاعدة البيانات الموحدة
const firebaseConfig = {
    databaseURL: "https://wedding-apps-cc913-default-rtdb.firebaseio.com/"
};
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// 2. تحديد مسار مشروع رحيم وحبيبة
const wishesRef = database.ref('wishes/rahim_habiba');

const audio = document.getElementById('bg-music');
let isPlaying = false;

document.addEventListener('DOMContentLoaded', () => {
    // 3. الاستماع واسترجاع التهاني لحظياً من الفايربيس
    wishesRef.on('child_added', (snapshot) => {
        const wish = snapshot.val();
        renderWish(wish, true);
    });
});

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

// 4. رفع التهنئة على قاعدة البيانات أونلاين
function addWish() {
    const nameInput = document.getElementById('guestName');
    const msgInput = document.getElementById('guestMessage');
    const name = nameInput.value.trim();
    const msg = msgInput.value.trim();
    
    if (name && msg) {
        const newWish = {
            name: name,
            msg: msg,
            timestamp: Date.now()
        };
        
        wishesRef.push(newWish);

        nameInput.value = '';
        msgInput.value = '';
    }
}

function renderWish(wish, prepend = true) {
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