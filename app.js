// Show welcome message when page loads
window.onload = function () {
    alert("Welcome to the Password Generator!");
};

function generatePassword() {
    let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lower = "abcdefghijklmnopqrstuvwxyz";
    let numbers = "0123456789";
    let symbols = "!@#$%&*?";

    let passwordPool = "";

    if (document.getElementById("upper").checked) passwordPool += upper;
    if (document.getElementById("lower").checked) passwordPool += lower;
    if (document.getElementById("numbers").checked) passwordPool += numbers;
    if (document.getElementById("symbols").checked) passwordPool += symbols;

    let length = document.getElementById("length").value;
    let result = document.getElementById("result");

    if (passwordPool === "") {
        alert("Please select at least one option!");
        result.value = "";
        return;
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * passwordPool.length);
        password += passwordPool[randomIndex];
    }

    result.value = password;

    // Password generated message
    alert("Your password is generated!");
}
