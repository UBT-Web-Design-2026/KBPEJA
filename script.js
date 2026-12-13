// LOGIN I PERDORUESVE

function login() {

    let emri = document.getElementById("username").value.trim();
    let kodi = document.getElementById("password").value;

    if (
        (emri == "Dreni Hasanaj" && kodi == "Peja2027") ||
        (emri == "Iber Kelmendi" && kodi == "klubioverall") ||
        (emri == "Olet Sharapolli" && kodi == "oletSH121") ||
        (emri == "Dion Zeli" && kodi == "Dion2027") ||
        (emri == "Arnis Marmullaku" && kodi == "Arnis2027") ||
        (emri == "Leon Hoxha" && kodi == "Leon2027") ||
        (emri == "Emrah Drenica" && kodi == "Emrah2027")
    ) {

        sessionStorage.setItem("perdoruesi", emri);

        document.getElementById("emriPerdoruesit").innerHTML = emri;

        document.getElementById("mireseardhja").style.display = "flex";

    }
    else {

        alert("Emri ose kodi eshte gabim!");

    }
}


// VAZHDIMI TE BILETAT

function vazhdoTeBiletat() {

    window.location.href = "./biletat.html";

}


// RUAJTJA E EMRIT TE PERDORUESIT

let perdoruesi = sessionStorage.getItem("perdoruesi");

let fushaEmrit = document.getElementById("emri");

if (fushaEmrit) {

    if (perdoruesi) {

        fushaEmrit.value = perdoruesi;

        fushaEmrit.readOnly = true;

    }
    else {

        window.location.href = "./login.html";

    }
}


// NUMRI DHE CMIMI I BILETAVE

let numri = 1;
let cmimi = 3;


// SHTIMI I BILETAVE

function shtoBilete() {

    if (numri < 10) {

        numri++;

    }

    document.getElementById("numri").innerHTML = numri;

    document.getElementById("totali").innerHTML =
        (numri * cmimi).toFixed(2) + " Euro";

}


// ZBRITJA E BILETAVE

function hiqBilete() {

    if (numri > 1) {

        numri--;

    }

    document.getElementById("numri").innerHTML = numri;

    document.getElementById("totali").innerHTML =
        (numri * cmimi).toFixed(2) + " Euro";

}


// KONFIRMIMI I REZERVIMIT

function rezervo() {

    let ndeshja = document.getElementById("ndeshja").value;

    if (!perdoruesi) {

        alert("Duhet te kyceni fillimisht!");

        window.location.href = "./login.html";

    }
    else if (ndeshja == "") {

        alert("Zgjedhe ndeshjen!");

    }
    else {

        alert(
            "Urime " + perdoruesi + "!" +
            "\nRezervimi demonstrues u krye me sukses!" +
            "\nNdeshja: " + ndeshja +
            "\nNumri i biletave: " + numri +
            "\nTotali: " + (numri * cmimi).toFixed(2) + " Euro" +
            "\nFaleminderit qe perkrahni KB Pejen!"
        );

    }
}


// DALJA NGA LLOGARIA

function logout() {

    sessionStorage.removeItem("perdoruesi");

    window.location.href = "./login.html";

}