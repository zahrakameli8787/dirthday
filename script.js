function showPage(id) {
    var pages = document.querySelectorAll(".page");

    for (var i = 0; i < pages.length; i++) {
        pages[i].hidden = true;
    }

    document.getElementById(id).hidden = false;
    window.scrollTo(0, 0);
}

function blowCandles() {
    document.getElementById("flames").innerHTML = "✨";
    document.getElementById("celebrate").hidden = false;
    document.getElementById("cakeNext").hidden = false;
}

function openLetter() {
    document.getElementById("message").hidden = false;
}

function saveWish() {
    var wish = document.getElementById("wishText").value;

    if (wish.trim() === "") {
        document.getElementById("status").innerHTML =
            "اول آرزوت رو بنویس.";
        return;
    }

    try {
        localStorage.setItem("birthdayWish", wish);
        document.getElementById("status").innerHTML =
            "آرزوت ذخیره شد 💙";
    } catch (e) {
        document.getElementById("status").innerHTML =
            "امکان ذخیره آرزو وجود ندارد.";
    }
}