// REGISTER

const registerForm =
document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",(e)=>{

e.preventDefault();

const user = {

name:
document.getElementById("fullname").value,

email:
document.getElementById("email").value,

password:
document.getElementById("password").value,

balance: 0,

transactions: []

};

localStorage.setItem(
user.email,
JSON.stringify(user)
);

alert("Registered!");

location.href="index.html";

});

}

// LOGIN

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",(e)=>{

e.preventDefault();

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const user =
JSON.parse(
localStorage.getItem(email)
);

if(user && user.password===password){

localStorage.setItem(
"loggedInUser",
email
);

location.href=
"dashboard.html";

}
else{

alert("Invalid Login");

}

});

}

function logout(){

localStorage.removeItem(
"loggedInUser"
);

location.href=
"index.html";

}