let input = document.getElementById("input");
let input2 = document.getElementById("input2");
let btn = document.getElementById("btn");
let btnSubmit = document.getElementById("btn-submit");
let sms = document.getElementById("sms");
let sms2 = document.getElementById("sms2");

btn.addEventListener("click", function () {
    let awnser = input.value;
    let awnser2 = input2.value;
    if (awnser.trim() == "") {
        sms.textContent = "please fill email input!";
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
    if (awnser2.trim() == "") {
        sms2.textContent = "please fill password input!";
        sms2.style.color = "red";
        input2.style.borderColor = "red";
    }
    else {
        sms2.textContent = "The pass has been successfully filled.";
        sms2.style.color = "rgb(0, 255, 119)";
        input2.style.borderColor = "rgb(0, 255, 119)";
        btn.style.display = "none";
        btnSubmit.style.display = "block";
    }
});