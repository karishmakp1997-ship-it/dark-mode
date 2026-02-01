const toggleBtn = document.getElementById("themeToggle");

// Load saved theme
window.onload = () => {
  const savedTheme = localStorage.getItem("theme");
  if(savedTheme === "dark"){
    document.body.classList.add("dark");
    toggleBtn.innerText = "☀️";
  }
};

// Toggle theme
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    toggleBtn.innerText = "☀️";
    localStorage.setItem("theme","dark");
  } else {
    toggleBtn.innerText = "🌙";
    localStorage.setItem("theme","light");
  }
});
