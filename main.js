
let btn = document.getElementById("btn");

//this by addEventListener()

btn.addEventListener("click",ShowResult);

function ShowResult() {
  let userName = document.getElementById("Name"); //span
  let inputname = document.getElementById("full_name").value;
  userName.innerHTML = inputname;
  userName.style.color = "gray";

  let userAge = document.getElementById("Age"); //span
  let inputAge = document.getElementById("age").value;
  userAge.innerHTML = inputAge;
  userAge.style.color = "gray";


  let userGrade = document.getElementById("Grade"); //span
  let inputGrade = document.getElementById("grade").value;
  userGrade.innerHTML = inputGrade;
  userGrade.style.color = "gray";

  return checkStatus();
}


// this by onclick
// btn.onclick = function () {
//   checkStatus();

//   let userName = document.getElementById("Name"); //span
//   let inputname = document.getElementById("full_name").value;
//   userName.innerHTML = inputname;
//   userName.style.color = "gray";

//   let userAge = document.getElementById("Age"); //span
//   let inputAge = document.getElementById("age").value;
//   userAge.innerHTML = inputAge;
//   userAge.style.color = "gray";


//   let userGrade = document.getElementById("Grade"); //span
//   let inputGrade = document.getElementById("grade").value;
//   userGrade.innerHTML = inputGrade;
//   userGrade.style.color = "gray";

// }

// document.forms[0].username
document.forms[0].onsubmit = function (event) {
  event.preventDefault();
};


function checkStatus() {

  let grade = document.getElementById("grade").value; // call input value
  let userStatus = document.getElementById("stu_status");//span
  let displayInfo = document.querySelector(".display_info");//result color


  if (grade >= 90 && grade <= 100) {
    userStatus.innerHTML = "Excellent";

    userStatus.style.cssText = "font-size: 20px; color: #16A34A; font-weight: bold;";
    displayInfo.style.cssText = "background-color: #DCFCE7";
  }
  else if (grade >= 75 && grade < 90) {
    userStatus.innerHTML = "very Good";
    userStatus.style.cssText = "font-size: 20px; color: #2563EB; font-weight: bold;";
    displayInfo.style.cssText = "background-color: #DBEAFE";
  }
  else if (grade >= 50 && grade < 75) {
    console.log("pass");
    userStatus.innerHTML = "pass";
    userStatus.style.cssText = "font-size: 20px; color: #D97706; font-weight: bold;";
    displayInfo.style.cssText = "background-color: #FEF3C7";
  }
  else if (grade >= 0 && grade < 50) {
    console.log("fail");
    userStatus.innerHTML = "fail";
    userStatus.style.cssText = "font-size: 20px; color: #DC2626; font-weight: bold;";
    displayInfo.style.cssText = "background-color: #FEE2E2";
  }
  else {
    console.log("invalid grade");
    userStatus.innerHTML = "invalid Grade";
    userStatus.style.cssText = "font-size: 20px; color: #6B7280; font-weight: bold;";
    displayInfo.style.cssText = "background-color: #F3F4F6";

  }
}



