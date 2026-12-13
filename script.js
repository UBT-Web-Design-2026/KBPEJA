function login() {

    let emri = document.getElementById("username").value;
    let kodi = document.getElementById("password").value;

    if (emri == "Dreni Hasanaj" && kodi == "Peja2027") {
        alert("Mire se erdhe Dreni!");
        window.location.href = "bileta.html";
    }
    else if (emri == "Iber Kelmendi" && kodi == "klubioverall") {
        alert("Mire se erdhe Iber!");
        window.location.href = "bileta.html";
    }
    else if (emri == "Olet Sharapolli" && kodi == "oletSH121") {
        alert("Mire se erdhe Olet!");
        window.location.href = "bileta.html";
    }
    else {
        alert("Emri ose kodi eshte gabim!");
    }
}