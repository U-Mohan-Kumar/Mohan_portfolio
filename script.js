// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Automatically update the copyright year
document.getElementById("year").textContent = new Date().getFullYear();

/*
  OPTIONAL: Add YouTube demonstration videos.
  1. Open your YouTube video.
  2. Copy the video ID from its URL.
     Example: https://www.youtube.com/watch?v=ABC123xyz
     Video ID = ABC123xyz
  3. Replace the placeholder inside the matching .video-placeholder with:
     <iframe src="https://www.youtube-nocookie.com/embed/ABC123xyz"
       title="Project demonstration" allowfullscreen loading="lazy"></iframe>
  Keep your video public or unlisted so visitors can view it.
*/
