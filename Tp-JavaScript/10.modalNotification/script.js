const modal = document.getElementById("myModal");
  const openBtn = document.getElementById("openBtn");
  const closeBtn = document.getElementById("closeBtn");

  openBtn.onclick = () => modal.showModal(); 
  closeBtn.onclick = () => modal.close(); 