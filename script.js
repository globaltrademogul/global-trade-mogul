const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");toggle.textContent=open?"×":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("inquiry-form").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent("Global Trade Mogul inquiry — "+(f.get("commodity")||"Trade opportunity"));const body=encodeURIComponent(
`Name: ${f.get("name")}\nCompany: ${f.get("company")||"Not provided"}\nEmail: ${f.get("email")}\nCountry: ${f.get("country")||"Not provided"}\nRole: ${f.get("role")}\nCommodity: ${f.get("commodity")||"Not specified"}\n\nRequirement:\n${f.get("message")}`);
const recipient="REPLACE_WITH_YOUR_BUSINESS_EMAIL";
if(recipient==="REPLACE_WITH_YOUR_BUSINESS_EMAIL"){document.getElementById("form-status").textContent="The website owner must add a business email address in script.js before inquiries can be sent. Your details have not been transmitted.";return;}
window.location.href=`mailto:${recipient}?subject=${subject}&body=${body}`;
});