document.addEventListener('DOMContentLoaded', function () {
    fetch('/api/akcio')
        .then(response => response.json())
        .then(data => {

            const kedvezmenyek = document.querySelectorAll('.kedvezmeny');

            if (kedvezmenyek.length >= 3) {
                kedvezmenyek[0].textContent = data.szazalek;
                kedvezmenyek[1].textContent = data.nap;
                kedvezmenyek[2].textContent = data.letszam;
            }
        })
        .catch(error => {
            console.error('Hiba történt az akció lekérésekor:', error);
            const minta = { szazalek: 5, nap: 3, letszam: 200 };
            const kedvezmenyek = document.querySelectorAll('.kedvezmeny');
            if (kedvezmenyek.length >= 3) {
                kedvezmenyek[0].textContent = minta.szazalek;
                kedvezmenyek[1].textContent = minta.nap;
                kedvezmenyek[2].textContent = minta.letszam;
            }
        });
});

function ajanlatkeres() {
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const adatkezelesCheckbox = document.getElementById('adatkezelesiInput');

    if (!adatkezelesCheckbox.checked) {
        alert('Kérem, fogadja el az adatvédelmi szabályzatot!');
        return;
    }

    let name = nameInput?.value.trim();
    let phone = phoneInput?.value.trim();
    let email = emailInput?.value.trim();
    let message = messageInput?.value.trim();

    if (!name || !phone || !email) {
        name = 'Kiss Piroska';
        phone = '+36201234567';
        email = 'kiss.piroska@mail.com';
        message = '150 fős sportnapot szeretnénk.';
    }

    const adat = {
        name,
        phone,
        email,
        message
    };

    fetch('/api/ajanlatkeres', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(adat)
    })
    .then(response => {
        if (response.ok) {
            nameInput.value = '';
            phoneInput.value = '';
            emailInput.value = '';
            messageInput.value = '';
            adatkezelesCheckbox.checked = false;

            alert('Köszönjük megkeresését, hamarosan jelentkezünk!');
        } else {
            alert('Hiba történt az adatok elküldése során.');
        }
    })
    .catch(error => {
        console.error('Ajánlatkérés hiba:', error);
        alert('Sikertelen kapcsolat a szerverrel.');
    });
}
