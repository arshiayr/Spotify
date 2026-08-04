let creatDiv = document.getElementById("creat-div");
let plus = document.getElementById("plus-icon");

let SpotifyLogo = document.getElementById("spotify-logo");

let MusicDiv1 = document.getElementById("music-div1");
let MusicDiv2 = document.getElementById("music-div2");
let MusicDiv3 = document.getElementById("music-div3");
let MusicDiv4 = document.getElementById("music-div4");
let MusicDiv5 = document.getElementById("music-div5");
let play1 = document.getElementById("play1");
let play2 = document.getElementById("play2");
let play3 = document.getElementById("play3");
let play4 = document.getElementById("play4");
let play5 = document.getElementById("play5");
let playLogo1 = document.getElementById("play-logo1");
let playLogo2 = document.getElementById("play-logo2");
let playLogo3 = document.getElementById("play-logo3");
let playLogo4 = document.getElementById("play-logo4");
let playLogo5 = document.getElementById("play-logo5");

let flag = true;
let flag1 = true;
let flag2 = true;
let flag3 = true;
let flag4 = true;
let flag5 = true;

MusicDiv1.addEventListener("mouseenter", function () {

    play1.style.opacity = "100%";
    playLogo1.style.marginBottom = "70px";
    playLogo1.style.paddingBottom = "10px";
    MusicDiv1.style.backgroundColor = "#35353572";
});
MusicDiv1.addEventListener("mouseleave", function () {

    play1.style.opacity = "0%";
    playLogo1.style.marginBottom = "60px";
    playLogo1.style.paddingBottom = "8px";
    MusicDiv1.style.backgroundColor = "#121212";
});

playLogo1.addEventListener("click", function () {
    if (flag1 == true) {
        playLogo1.src = "./logo/pause.png";
        playLogo2.src = "./logo/play.png";
        playLogo3.src = "./logo/play.png";
        playLogo4.src = "./logo/play.png";
        playLogo5.src = "./logo/play.png";
        document.getElementById("Radio_Edit").play();
        document.getElementById("Nur-Mailbox").pause();
        document.getElementById("BLN").pause();
        document.getElementById("Tití-Me-Preguntó").pause();
        document.getElementById("Wackelkontakt").pause();
        flag1 = false;
        flag2 = true;
        flag3 = true;
        flag4 = true;
        flag5 = true;
    }
    else {
        playLogo1.src = "./logo/play.png";
        flag1 = true;
        document.getElementById("Radio_Edit").pause();
    }
});

MusicDiv2.addEventListener("mouseenter", function () {

    play2.style.opacity = "100%";
    playLogo2.style.marginBottom = "70px";
    playLogo2.style.paddingBottom = "10px";
    MusicDiv2.style.backgroundColor = "#35353572";
});
MusicDiv2.addEventListener("mouseleave", function () {

    play2.style.opacity = "0%";
    playLogo2.style.marginBottom = "60px";
    playLogo2.style.paddingBottom = "8px";
    MusicDiv2.style.backgroundColor = "#121212";
});

playLogo2.addEventListener("click", function () {
    if (flag2 == true) {
        playLogo1.src = "./logo/play.png";
        playLogo2.src = "./logo/pause.png";
        playLogo3.src = "./logo/play.png";
        playLogo4.src = "./logo/play.png";
        playLogo5.src = "./logo/play.png";
        document.getElementById("Nur-Mailbox").play();
        document.getElementById("Radio_Edit").pause();
        document.getElementById("BLN").pause();
        document.getElementById("Tití-Me-Preguntó").pause();
        document.getElementById("Wackelkontakt").pause();
        flag1 = true;
        flag2 = false;
        flag3 = true;
        flag4 = true;
        flag5 = true;
    }
    else {
        playLogo2.src = "./logo/play.png";
        flag2 = true;
        document.getElementById("Nur-Mailbox").pause();
    }
});


MusicDiv3.addEventListener("mouseenter", function () {

    play3.style.opacity = "100%";
    playLogo3.style.marginBottom = "70px";
    playLogo3.style.paddingBottom = "10px";
    MusicDiv3.style.backgroundColor = "#35353572";
});
MusicDiv3.addEventListener("mouseleave", function () {

    play3.style.opacity = "0%";
    playLogo3.style.marginBottom = "60px";
    playLogo3.style.paddingBottom = "8px";
    MusicDiv3.style.backgroundColor = "#121212";
});

playLogo3.addEventListener("click", function () {
    if (flag3 == true) {
        playLogo1.src = "./logo/play.png";
        playLogo2.src = "./logo/play.png";
        playLogo3.src = "./logo/pause.png";
        playLogo4.src = "./logo/play.png";
        playLogo5.src = "./logo/play.png";
        document.getElementById("BLN").play();
        document.getElementById("Nur-Mailbox").pause();
        document.getElementById("Radio_Edit").pause();
        document.getElementById("Tití-Me-Preguntó").pause();
        document.getElementById("Wackelkontakt").pause();
        flag1 = true;
        flag2 = true;
        flag3 = false;
        flag4 = true;
        flag5 = true;
    }
    else {
        playLogo3.src = "./logo/play.png";
        flag3 = true;
        document.getElementById("BLN").pause();
    }
});

MusicDiv4.addEventListener("mouseenter", function () {

    play4.style.opacity = "100%";
    playLogo4.style.marginBottom = "70px";
    playLogo4.style.paddingBottom = "10px";
    MusicDiv4.style.backgroundColor = "#35353572";
});
MusicDiv4.addEventListener("mouseleave", function () {

    play4.style.opacity = "0%";
    playLogo4.style.marginBottom = "60px";
    playLogo4.style.paddingBottom = "8px";
    MusicDiv4.style.backgroundColor = "#121212";
});

playLogo4.addEventListener("click", function () {
    if (flag4 == true) {
        playLogo1.src = "./logo/play.png";
        playLogo2.src = "./logo/play.png";
        playLogo3.src = "./logo/play.png";
        playLogo4.src = "./logo/pause.png";
        playLogo5.src = "./logo/play.png";
        document.getElementById("Tití-Me-Preguntó").play();
        document.getElementById("BLN").pause();
        document.getElementById("Nur-Mailbox").pause();
        document.getElementById("Radio_Edit").pause();
        document.getElementById("Wackelkontakt").pause();
        flag1 = true;
        flag2 = true;
        flag3 = true;
        flag4 = false;
        flag5 = true;
    }
    else {
        playLogo4.src = "./logo/play.png";
        flag4 = true;
        document.getElementById("Tití-Me-Preguntó").pause();
    }
});


MusicDiv5.addEventListener("mouseenter", function () {

    play5.style.opacity = "100%";
    playLogo5.style.marginBottom = "70px";
    playLogo5.style.paddingBottom = "10px";
    MusicDiv5.style.backgroundColor = "#35353572";
});
MusicDiv5.addEventListener("mouseleave", function () {

    play5.style.opacity = "0%";
    playLogo5.style.marginBottom = "60px";
    playLogo5.style.paddingBottom = "8px";
    MusicDiv5.style.backgroundColor = "#121212";
});

playLogo5.addEventListener("click", function () {
    if (flag5 == true) {
        playLogo1.src = "./logo/play.png";
        playLogo2.src = "./logo/play.png";
        playLogo3.src = "./logo/play.png";
        playLogo4.src = "./logo/play.png";
        playLogo5.src = "./logo/pause.png";
        document.getElementById("Wackelkontakt").play();
        document.getElementById("Tití-Me-Preguntó").pause();
        document.getElementById("BLN").pause();
        document.getElementById("Nur-Mailbox").pause();
        document.getElementById("Radio_Edit").pause();
        flag1 = true;
        flag2 = true;
        flag3 = true;
        flag4 = true;
        flag5 = false;
    }
    else {
        playLogo5.src = "./logo/play.png";
        flag5 = true;
        document.getElementById("Wackelkontakt").pause();
    }
});

creatDiv.addEventListener("click", function () {
    if (flag == true) {
        plus.src = "./logo/plus 2.png";
        flag = false;
    }
    else {
        plus.src = "./logo/plus.png";
        flag = true;
    }
});

SpotifyLogo.addEventListener("click", function () {
    let search = document.getElementById("input-search").value;
    let anwser = search.toLowerCase();
    if (anwser.trim() == "rakete - party edit") {
        MusicDiv1.style.backgroundColor = "#464646";
        MusicDiv2.style.backgroundColor = "#121212";
        MusicDiv3.style.backgroundColor = "#121212";
        MusicDiv4.style.backgroundColor = "#121212";
        MusicDiv5.style.backgroundColor = "#121212";
        document.getElementById("input-search").value = "";
    }
    else if (anwser.trim() == "nur milbox") {
        MusicDiv1.style.backgroundColor = "#121212";
        MusicDiv2.style.backgroundColor = "#464646";
        MusicDiv3.style.backgroundColor = "#121212";
        MusicDiv4.style.backgroundColor = "#121212";
        MusicDiv5.style.backgroundColor = "#121212";
        document.getElementById("input-search").value = "";
    }
    else if (anwser.trim() == "bln") {
        MusicDiv1.style.backgroundColor = "#121212";
        MusicDiv2.style.backgroundColor = "#121212";
        MusicDiv3.style.backgroundColor = "#464646";
        MusicDiv4.style.backgroundColor = "#121212";
        MusicDiv5.style.backgroundColor = "#121212";
        document.getElementById("input-search").value = "";
    }
    else if (anwser.trim() == "tití me preguntó") {
        MusicDiv1.style.backgroundColor = "#121212";
        MusicDiv2.style.backgroundColor = "#121212";
        MusicDiv3.style.backgroundColor = "#121212";
        MusicDiv4.style.backgroundColor = "#464646";
        MusicDiv5.style.backgroundColor = "#121212";
        document.getElementById("input-search").value = "";
    }
    else if (anwser.trim() == "wackelkontakt") {
        MusicDiv1.style.backgroundColor = "#121212";
        MusicDiv2.style.backgroundColor = "#121212";
        MusicDiv3.style.backgroundColor = "#121212";
        MusicDiv4.style.backgroundColor = "#121212";
        MusicDiv5.style.backgroundColor = "#464646";
        document.getElementById("input-search").value = "";
    }

});