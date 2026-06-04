// ==========================
// SIGNUP FORM
// ==========================

const signupForm =
document.getElementById("signupForm");

if(signupForm){

    signupForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const name =
        document.getElementById("name").value;

        const email =
        document.getElementById("email").value;

        const password =
        document.getElementById("password").value;

        if(name === "" || email === "" || password === ""){

            alert("Please fill all fields");
            return;
        }

        if(password.length < 6){

            alert(
                "Password must be at least 6 characters"
            );

            return;
        }

        localStorage.setItem(
            "user",
            JSON.stringify({
                name,
                email,
                password
            })
        );

        alert("Signup Successful");

        window.location.href = "login.html";

    });

}

// ==========================
// LOGIN FORM
// ==========================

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
        JSON.parse(localStorage.getItem("user"));

        if(!user){

            alert("Please Signup First");

            return;
        }

        if(
            email === user.email &&
            password === user.password
        ){

            alert("Login Successful");

            window.location.href =
            "index.html";

        }
        else{

            alert("Invalid Email or Password");

        }

    });

}