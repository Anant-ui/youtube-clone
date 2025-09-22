// Example: Simple search filter
const searchInput = document.querySelector(".search-bar input");
const videos = document.querySelectorAll(".video-card");
var side = document.querySelector('.sidebar')
var menu = document.querySelector('#menu')
searchInput.addEventListener("keyup", (e) => {
  const term = e.target.value.toLowerCase();
  videos.forEach(video => {
    const title = video.querySelector("h3").textContent.toLowerCase();
    video.style.display = title.includes(term) ? "block" : "none";
  });
});

const menuBtn = document.getElementById('menu');
const sidebar = document.querySelector('.sidebar');
const content = document.querySelector('.content');

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  content.classList.toggle('sidebar-open');
});
