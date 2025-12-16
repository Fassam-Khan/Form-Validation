var email = document.getElementById("email");
var password = document.getElementById("password");
function formSubmit(e) {
    e.preventDefault();

    if(email.value.trim() == ""){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please Enter Your Email",
            footer: '<a href="#">Why do I have this issue?</a>'
          });
    }
    if(password.value.trim() == ""){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please Enter Your Password",
            footer: '<a href="#">Why do I have this issue?</a>'
          });
    }   

   if(email.value.trim() != "" && password.value.trim() != ""){
    Swal.fire({
        title: "Account Created",
        icon: "success",
        draggable: true
      });
      setTimeout(() => {
        window.location.href = "dashboard.html";

        
      }, 2000);

   }
    
    email.value = ''
    password.value = ''



}