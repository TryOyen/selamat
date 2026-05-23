let password = "";
let correctPassword = "230506";

function addNumber(num){

  if(password.length < 6){
    password += num;
    updateDots();
  }

}

function removeNumber(){

  password = password.slice(0,-1);
  updateDots();

}

function updateDots(){

  const slots = document.querySelectorAll(".pass-slot");

  slots.forEach((slot,index)=>{

    if(index < password.length){

      slot.classList.add("active");

    }else{

      slot.classList.remove("active");

    }

  });

}

function checkPassword(){

  if(password === correctPassword){

    window.location.href = "home.html";

  }else{

    alert("Password salah 😭");

    password = "";
    updateDots();

  }

}