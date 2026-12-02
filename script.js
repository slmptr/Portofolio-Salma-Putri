const menuBtn=document.getElementById("menuBtn");
const navMenu=document.getElementById("navMenu");
menuBtn.addEventListener("click",()=>{const open=navMenu.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".nav-menu a").forEach(a=>a.addEventListener("click",()=>{navMenu.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
