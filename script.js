// Perdoruesit e KB Pejes

const perdoruesit = [
    { emri: "Dreni Hasanaj", kodi: "Peja2027" },
    { emri: "Iber Kelmendi", kodi: "klubioverall" },
    { emri: "Olet Sharapolli", kodi: "oletSH121" },
    { emri: "Dion Zeli", kodi: "Dion2027" },
    { emri: "Arnis Marmullaku", kodi: "Arnis2027" },
    { emri: "Leon Hoxha", kodi: "Leon2027" },
    { emri: "Emrah Drenica", kodi: "Emrah2027" }
];

// Funksionimi i Login-it

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let emri = document.getElementById("username").value.trim();
        let kodi = document.getElementById("password").value;

        let useri = perdoruesit.find(function(user) {

            return user.emri.toLowerCase() === emri.toLowerCase()
                && user.kodi === kodi;

        });

        if (useri) {

            sessionStorage.setItem("perdoruesi", useri.emri);

            alert("Mire se erdhe, " + useri.emri + "!");

            window.location.href = "bileta.html";

        } else {

            alert("Emri ose fjalekalimi eshte gabim!");

        }

    });

}