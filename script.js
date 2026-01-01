document.addEventListener("DOMContentLoaded", () => {
  console.log("الموقع يعمل بنجاح - Developed by Root Agent Team");

  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener("click", () => {
      mobileBtn.classList.toggle("open");
      navMenu.classList.toggle("active");

      document.body.style.overflow = navMenu.classList.contains("active")
        ? "hidden"
        : "auto";
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileBtn.classList.remove("open");
        navMenu.classList.remove("active");
        document.body.style.overflow = "auto";
      });
    });

    document.addEventListener("click", (e) => {
      if (
        !navMenu.contains(e.target) &&
        !mobileBtn.contains(e.target) &&
        navMenu.classList.contains("active")
      ) {
        mobileBtn.classList.remove("open");
        navMenu.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  }
});

window.addEventListener("scroll", () => {
  const header = document.querySelector(".main-header");
  if (header) {
    if (window.scrollY > 50) {
      header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
    } else {
      header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }
  }
});

function showAlert() {
  alert("شكراً لاهتمامك! سنقوم بتحويلك لصفحة الحجز قريباً.");
}
