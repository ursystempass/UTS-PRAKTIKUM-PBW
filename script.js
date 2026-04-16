document.querySelectorAll(".cta-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    console.log("LOME interaction triggered");
  });
});

function setPrice(type) {
  const monthly = document.getElementById("monthlyCards");
  const yearly = document.getElementById("yearlyCards");

  if (type === "bulanan" || type === "monthly") {
    monthly.style.display = "flex";
    yearly.style.display = "none";
  } else {
    monthly.style.display = "none";
    yearly.style.display = "flex";
  }
}
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let msg = document.getElementById("formMsg");

  if(name === "" || email === "" || message === ""){
    msg.innerText = "Semua field wajib diisi!";
    msg.style.color = "red";
    return;
  }

  if(!email.includes("@")){
    msg.innerText = "Email tidak valid!";
    msg.style.color = "red";
    return;
  }

  msg.innerText = "Pesan berhasil dikirim!";
  msg.style.color = "lightgreen";
});


document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
});