function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: 'smooth'
  });
}
function showProfile(name, role, desc, img) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-name").innerText = name;
  document.getElementById("modal-role").innerText = role;
  document.getElementById("modal-desc").innerText = desc;
  document.getElementById("modal-img").src = img;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// klik luar modal = tutup
window.onclick = function(event) {
  let modal = document.getElementById("modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

window.addEventListener("scroll", function() {
  const scroll = window.scrollY;
  const hero = document.querySelector(".hero");

  hero.style.backgroundPositionY = scroll * 0.4 + "px";
});