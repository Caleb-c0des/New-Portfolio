// Find the button
const themeBtn = document.getElementById("themeBtn");

// Function to apply a theme
function applyTheme(theme) {
  document.body.className = theme; // set body class
  themeBtn.textContent = theme === "light" ? "🌙" : "☀️"; // set icon
  localStorage.setItem("theme", theme); // save choice
}

// Load saved theme on page load
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  applyTheme("light"); // default theme
}

// Toggle theme when button is clicked
themeBtn.addEventListener("click", () => {
  const currentTheme = document.body.className;
  if (currentTheme === "dark") {
    applyTheme("light");
  } else {
    applyTheme("dark");
  }
});
const navLinks = document.querySelectorAll(".nav-link");

    // Click event: add red to clicked link, remove from others
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      });
    });
