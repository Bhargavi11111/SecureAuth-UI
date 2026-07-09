/* =====================================================
   SecureAuth UI
   script.js
===================================================== */

/* ==========================================
        LOGIN PASSWORD TOGGLE
========================================= */

function toggleLoginPassword() {

    const password = document.getElementById("loginPassword");

    password.type =
        password.type === "password"
        ? "text"
        : "password";

}

/* ==========================================
      REGISTER PASSWORD TOGGLE
========================================= */

function toggleRegisterPassword() {

    const password = document.getElementById("password");

    password.type =
        password.type === "password"
        ? "text"
        : "password";

}

/* ==========================================
        LOGIN VALIDATION
========================================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

loginForm.addEventListener("submit", function(e){

e.preventDefault();

const email =
document.getElementById("loginEmail").value.trim();

const password =
document.getElementById("loginPassword").value.trim();

const message =
document.getElementById("loginMessage");

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(email==="" || password===""){

message.innerHTML =
"<span class='error'>Please fill in all fields.</span>";

return;

}

if(!emailPattern.test(email)){

message.innerHTML =
"<span class='error'>Enter a valid email address.</span>";

return;

}

if(password.length<6){

message.innerHTML =
"<span class='error'>Password must contain at least 6 characters.</span>";

return;

}

message.innerHTML =
"<span class='success'>Login Successful.</span>";

});

}

/* ==========================================
        PASSWORD STRENGTH
========================================= */

const password =
document.getElementById("password");

if(password){

password.addEventListener("keyup", function(){

const strength =
document.getElementById("strengthMessage");

const value =
password.value;

if(value.length<6){

strength.innerHTML =
"<span class='error'>Weak Password</span>";

}

else if(value.length<10){

strength.innerHTML =
"<span style='color:#f59e0b;font-weight:600;'>Medium Password</span>";

}

else{

strength.innerHTML =
"<span class='success'>Strong Password</span>";

}

});

}
/* ==========================================
      CONFIRM PASSWORD VALIDATION
========================================= */

const confirmPassword =
document.getElementById("confirmPassword");

if(password && confirmPassword){

confirmPassword.addEventListener("keyup", function(){

const matchMessage =
document.getElementById("matchMessage");

if(password.value === confirmPassword.value){

matchMessage.innerHTML =
"<span class='success'>Passwords match.</span>";

}
else{

matchMessage.innerHTML =
"<span class='error'>Passwords do not match.</span>";

}

});

}

/* ==========================================
        USERNAME AJAX CHECK
========================================= */

const username =
document.getElementById("username");

if(username){

username.addEventListener("keyup", function(){

const value = this.value.trim();

if(value.length < 3){

document.getElementById("usernameMessage").innerHTML = "";

return;

}

fetch("check_user.php?username=" + encodeURIComponent(value))

.then(response => response.text())

.then(data => {

document.getElementById("usernameMessage").innerHTML = data;

})

.catch(() => {

document.getElementById("usernameMessage").innerHTML =
"<span class='error'>Server Error</span>";

});

});

}

/* ==========================================
            EMAIL AJAX CHECK
========================================= */

const email =
document.getElementById("email");

if(email){

email.addEventListener("keyup", function(){

const value = this.value.trim();

if(value.length < 5){

document.getElementById("emailMessage").innerHTML = "";

return;

}

fetch("check_user.php?email=" + encodeURIComponent(value))

.then(response => response.text())

.then(data => {

document.getElementById("emailMessage").innerHTML = data;

})

.catch(() => {

document.getElementById("emailMessage").innerHTML =
"<span class='error'>Server Error</span>";

});

});

}

/* ==========================================
        REGISTRATION VALIDATION
========================================= */

const registerForm =
document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", function(e){

e.preventDefault();

const fullName =
document.getElementById("fullName").value.trim();

const usernameValue =
document.getElementById("username").value.trim();

const emailValue =
document.getElementById("email").value.trim();

const passwordValue =
document.getElementById("password").value;

const confirmValue =
document.getElementById("confirmPassword").value;

const terms =
document.getElementById("terms").checked;

const message =
document.getElementById("registerMessage");

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(
fullName === "" ||
usernameValue === "" ||
emailValue === "" ||
passwordValue === "" ||
confirmValue === ""
){

message.innerHTML =
"<span class='error'>Please fill in all required fields.</span>";

return;

}

if(!emailPattern.test(emailValue)){

message.innerHTML =
"<span class='error'>Please enter a valid email address.</span>";

return;

}

if(passwordValue.length < 6){

message.innerHTML =
"<span class='error'>Password must be at least 6 characters long.</span>";

return;

}

if(passwordValue !== confirmValue){

message.innerHTML =
"<span class='error'>Passwords do not match.</span>";

return;

}

if(!terms){

message.innerHTML =
"<span class='error'>Please accept the Terms & Conditions.</span>";

return;

}

message.innerHTML =
"<span class='success'>Registration Successful!</span>";

this.reset();

document.getElementById("strengthMessage").innerHTML = "";
document.getElementById("matchMessage").innerHTML = "";
document.getElementById("usernameMessage").innerHTML = "";
document.getElementById("emailMessage").innerHTML = "";

});

}

/* ==========================================
        END OF FILE
========================================= */