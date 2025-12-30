const container =document.getElementById("containers");
const cards = document.querySelectorAll(".card");

function applyResponsiveFlex() {
  const isMobile = window.innerWidth <= 768;
  cards.forEach(card => {
    card.style.flex = isMobile ? "1 1 45%" : "1";
  }); 
}

window.addEventListener("resize", applyResponsiveFlex);
applyResponsiveFlex(); 

