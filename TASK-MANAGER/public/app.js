const API =
"http://localhost:5000/api/tasks";

async function addTask(){

 const title =
 document.getElementById("title").value;

 const description =
 document.getElementById("desc").value;

 const token =
 localStorage.getItem("token");

 await fetch(API,{
  method:"POST",
  headers:{
   "Content-Type":"application/json",
   "x-auth-token":token
  },
  body:JSON.stringify({
   title,
   description
  })
 });

 loadTasks();
}

async function loadTasks(){

 const token =
 localStorage.getItem("token");

 const res =
 await fetch(API,{
  headers:{
   "x-auth-token":token
  }
 });

 const tasks =
 await res.json();

 let html="";

 tasks.forEach(task=>{
  html += `
  <li>
  ${task.title}
  (${task.status})
  </li>
  `;
 });

 document.getElementById(
 "taskList"
 ).innerHTML=html;
}

loadTasks();