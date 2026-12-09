let students = JSON.parse(localStorage.getItem("reg_students") || "[]");

function showPass(){
  let p = document.getElementById("sPass");
  if(p.type == "password"){ p.type = "text"; }
  else { p.type = "password"; }
}

function register(){
  let name = document.getElementById("sName").value;
  let roll = document.getElementById("sRoll").value;
  let mobile = document.getElementById("sMobile").value;
  let email = document.getElementById("sEmail").value;
  let course = document.getElementById("sCourse").value;
  let pass = document.getElementById("sPass").value;

  if(name == "" || roll == "" || mobile == "" || pass == ""){
    alert("Name, Roll, Mobile, Password dia!");
    return;
  }

  students.push({name:name, roll:roll, mobile:mobile, email:email, course:course});
  localStorage.setItem("reg_students", JSON.stringify(students));

  document.getElementById("msg").innerText = "Registration Successful! " + name;

  document.getElementById("sName").value = "";
  document.getElementById("sRoll").value = "";
  document.getElementById("sMobile").value = "";
  document.getElementById("sEmail").value = "";
  document.getElementById("sPass").value = "";
  showList();
}

function deleteStudent(i){
  if(confirm("Delete kariba?")){
    students.splice(i,1);
    localStorage.setItem("reg_students", JSON.stringify(students));
    showList();
  }
}

function clearAll(){
  if(confirm("Sabu delete kariba?")){
    students = [];
    localStorage.setItem("reg_students", JSON.stringify(students));
    showList();
  }
}

function showList(){
  let html = "";
  students.forEach((s,i)=>{
    html += "<tr><td>"+s.roll+"</td><td>"+s.name+"</td><td>"+s.mobile+"</td><td>"+s.course+"</td><td><button onclick='deleteStudent("+i+")'>Delete</button></td></tr>";
  });
  document.getElementById("list").innerHTML = html || "<tr><td colspan='5'>No Student Registered Yet</td></tr>";
}

showList();