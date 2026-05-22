document.getElementById("myForm").addEventListener("submit", function(e){

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let message = document.getElementById("message").value;

  if(name === "" || email === "" || phone === "" || message === ""){
    alert("Please fill all fields");
    e.preventDefault();
    return;
  }

  if(!email.includes("@")){
    alert("Enter valid email");
    e.preventDefault();
    return;
  }

  if(phone.length < 10){
    alert("Phone number must be 10 digits");
    e.preventDefault();
    return;
  }

  alert("Form Submitted Successfully");

});