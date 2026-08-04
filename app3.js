let input = document.getElementById("input");
let btn = document.getElementById("btn");
let btnSubmit = document.getElementById("btn-submit");
let sms = document.getElementById("sms");

btn.addEventListener("click", function () {
    let awnser = input.value;
    if (awnser.trim() == "") {
        sms.textContent = "This email is invalid. Make sure it is spelled correctly.";
        sms.style.color = "red";
        input.style.borderColor = "red";
    }
    else {
        sms.textContent = "The Email has been successfully filled.";
        sms.style.color = "rgb(0, 255, 119)";
        input.style.borderColor = "rgb(0, 255, 119)";
        btn.style.display = "none";
        btnSubmit.style.display = "block";
    }
});