// Footer year
    document.getElementById("year").textContent = new Date().getFullYear();

    // Subscribe interaction
    document.getElementById("subscribeBtn").addEventListener("click", () => {
      alert("Thanks for subscribing to Tech Pulse!");
    });

    // Mobile nav toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("show");
    });