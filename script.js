const API = "http://localhost:5000/api";

// LOGIN
function login(){
fetch(`${API}/auth/login`,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
username:document.getElementById("u").value,
password:document.getElementById("p").value
})
})
.then(r=>r.json())
.then(d=>{
if(!d.success) return alert("Invalid login");

localStorage.setItem("user",document.getElementById("u").value);
localStorage.setItem("role",d.role);

window.location = d.role==="admin" ? "admin.html" : "dashboard.html";
});
}