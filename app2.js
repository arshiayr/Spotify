let input = document.getElementById("input");
let btn = document.getElementById("btn");
let btnSubmit = document.getElementById("btn-submit");
let sms = document.getElementById("sms");
let linkLogo1 = document.getElementById("link-logo1");
let linkLogo2 = document.getElementById("link-logo2");
let linkLogo3 = document.getElementById("link-logo3");


btn.addEventListener("click", function () {
    let awnser = input.value;
    if (awnser.trim() == "") {
        sms.textContent = "Please enter your Spotify username or email address.";
        sms.style.color = "rgb(255, 99, 99)";
        input.style.borderColor = "red";
    }
    else {
        sms.textContent = "The input has been successfully filled.";
        sms.style.color = "rgb(0, 255, 119)";
        input.style.borderColor = "rgb(0, 255, 119)";
        btn.style.display = "none";
        btnSubmit.style.display = "block";
    }
});

linkLogo1.addEventListener("click", function () {
    alert("Login successfully completed.");
});
linkLogo2.addEventListener("click", function () {
    alert("Login successfully completed.");
});
linkLogo3.addEventListener("click", function () {
    alert("Login successfully completed.");
});
