function checkPassword() {

    let password = document.getElementById("password").value;
    let score = 0;

    if(password.length >= 8)
        score++;

    if(/[A-Z]/.test(password))
        score++;

    if(/[0-9]/.test(password))
        score++;

    if(/[!@#$%^&*(),.?":{}|<>]/.test(password))
        score++;

    let result = document.getElementById("result");

    if(score <= 1){
        result.innerHTML = "Weak Password ❌";
        result.style.color = "red";
    }
    else if(score <= 3){
        result.innerHTML = "Medium Password ⚠️";
        result.style.color = "orange";
    }
    else{
        result.innerHTML = "Strong Password ✅";
        result.style.color = "lime";
    }
}
function generatePassword(){

    let chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for(let i=0; i<12; i++){
        password += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );
    }

    document.getElementById("generatedPassword").innerHTML =
    password;
}
async function generateHash(){

    let text =
    document.getElementById("hashInput").value;

    const encoder = new TextEncoder();
    const data = encoder.encode(text);

    const hashBuffer =
    await crypto.subtle.digest('SHA-256', data);

    const hashArray =
    Array.from(new Uint8Array(hashBuffer));

    const hashHex =
    hashArray.map(b =>
    b.toString(16).padStart(2, '0')).join('');

    document.getElementById("hashResult").innerHTML =
    hashHex;
}
function checkURL(){

    let url =
    document.getElementById("urlInput").value;

    let result =
    document.getElementById("urlResult");

    let suspiciousWords =
    ["login","verify","bank","free","gift","winner"];

    let found = false;

    for(let word of suspiciousWords){

        if(url.toLowerCase().includes(word)){
            found = true;
            break;
        }
    }

    if(!url.startsWith("https://")){
        result.innerHTML =
        "⚠️ Warning: Website is not using HTTPS";
        result.style.color = "orange";
    }
    else if(found){
        result.innerHTML =
        "⚠️ Suspicious URL Detected";
        result.style.color = "red";
    }
    else{
        result.innerHTML =
        "✅ URL Appears Safe";
        result.style.color = "lime";
    }
}
function encryptText(){

    let text =
    document.getElementById("plainText").value;

    let encrypted =
    btoa(text);

    document.getElementById(
    "encryptionResult").innerHTML =
    encrypted;
}

function decryptText(){

    let text =
    document.getElementById("plainText").value;

    try{

        let decrypted =
        atob(text);

        document.getElementById(
        "encryptionResult").innerHTML =
        decrypted;

    }
    catch{

        document.getElementById(
        "encryptionResult").innerHTML =
        "Invalid Encrypted Text";
    }
}
function togglePassword(){

    let pass =
    document.getElementById("password");

    if(pass.type==="password"){
        pass.type="text";
    }else{
        pass.type="password";
    }

}

function copyPassword(){

    let text =
    document.getElementById("generatedPassword").innerText;

    navigator.clipboard.writeText(text);

    alert("Password Copied!");
}
function copyHash(){

let hash=document.getElementById("hashResult").innerText;

navigator.clipboard.writeText(hash);

alert("Hash Copied!");
}

function clearHash(){

document.getElementById("hashInput").value="";

document.getElementById("hashResult").innerHTML="";

document.getElementById("charCount").innerHTML="0";

}

function countCharacters(){

let total=

document.getElementById("hashInput").value.length;

document.getElementById("charCount").innerHTML=total;

}
function copyEncrypted(){

let text =
document.getElementById("encryptionResult").innerText;

if(text==""){
    alert("Nothing to copy!");
    return;
}

navigator.clipboard.writeText(text);

alert("Copied Successfully!");
}

function clearEncryption(){

document.getElementById("plainText").value="";

document.getElementById("encryptionResult").innerHTML="";

}
function updateClock(){

    let now = new Date();

    let time = now.toLocaleTimeString();

    let date = now.toLocaleDateString();

    let clock = document.getElementById("clock");

    if(clock){

        clock.innerHTML = "📅 " + date + " | 🕒 " + time;

    }

}

setInterval(updateClock,1000);

updateClock();
window.addEventListener("load", function(){

    setTimeout(function(){

        let loader = document.getElementById("loader");

        if(loader){

            loader.style.display = "none";

        }

    },2000);

});
// =============================
// Typing Animation
// =============================

const texts = [

"Protecting Users Through Modern Cyber Security Tools",

"Scanning URLs For Threats...",

"Generating Secure Passwords...",

"Encrypting Your Sensitive Data...",

"Cyber Security Starts Here..."

];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === texts.length){
        count = 0;
    }

    currentText = texts[count];

    letter = currentText.slice(0, ++index);

    let typing = document.getElementById("typing");

    if(typing){

        typing.textContent = letter;

    }

    if(letter.length === currentText.length){

        count++;

        index = 0;

        setTimeout(type,1500);

    }else{

        setTimeout(type,70);

    }

})();