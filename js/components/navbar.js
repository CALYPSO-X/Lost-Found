function loadNavbar() {
    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    navbar.innerHTML = `
        <header class="navbar">
            <div class="container navbar-container">

                <a href="../index.html" class="logo">
                    Lost <span>&</span> Found
                </a>

                <nav class="nav-links">
                    <a href="../index.html">Home</a>
                    <a href="../pages/search.html">Search</a>
                    <a href="../pages/report.html">Report</a>
                    
                    <a href="../pages/register.html">Register</a>
                    <a href="../pages/login.html">Login</a>
                </nav>

                <button class="menu-btn" id="menuBtn">
                    ☰
                </button>

            </div>
        </header>
    `;

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.querySelector(".nav-links");

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}