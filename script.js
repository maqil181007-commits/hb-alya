const correctPin = '0607';
let currentPin = '';

const passwordInput = document.getElementById('password');
const music = document.getElementById('music');

function updateInput() {
    passwordInput.value = '•'.repeat(currentPin.length);
}

function addNumber(num) {
    if (currentPin.length >= 4) return;

    currentPin += num;
    updateInput();
}

function clearPassword() {
    currentPin = currentPin.slice(0, -1);
    updateInput();
}

function checkPassword() {

    if (currentPin.length !== 4) {
        flashMessage('Masukkan 4 angka');
        return;
    }

    if (currentPin === correctPin) {

        // Mainkan lagu
        if (music) {
            music.currentTime = 0;

            music.play().catch(() => {
                console.log("Autoplay disekat oleh browser.");
            });
        }

        flashMessage("Selamat Datang ❤️");

        // Tunggu sekejap sebelum masuk page seterusnya
        setTimeout(() => {
            window.location.href = "surprise.html";
        }, 1000);

    } else {

        currentPin = '';
        updateInput();
        flashMessage('PIN salah, cuba lagi');

    }

}

function flashMessage(text) {

    const card = document.querySelector('.container');

    const previous = document.querySelector('.toast');

    if (previous) previous.remove();

    const toast = document.createElement('div');

    toast.className = 'toast';

    toast.textContent = text;

    card.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    }, 2000);

}

// Cuba mainkan muzik selepas pengguna klik mana-mana bahagian page
document.addEventListener("click", function () {

    if (music) {

        music.play().catch(() => {});

    }

}, { once: true });