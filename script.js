function login(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === ""){
        alert("Please enter your email and password.");
        return;
    }

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("homePage").style.display = "block";
}