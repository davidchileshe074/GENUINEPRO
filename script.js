document.addEventListener("DOMContentLoaded", () => {
  // --- Mobile Menu Toggle ---
  const mobileBtn = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      const isActive = navLinks.classList.toggle("active");
      const icon = mobileBtn.querySelector(".material-symbols-outlined");
      icon.textContent = isActive ? "close" : "menu";

      // Premium: Prevent background scroll when menu is open
      document.body.style.overflow = isActive ? "hidden" : "auto";
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        document.body.style.overflow = "auto";
        const icon = mobileBtn.querySelector(".material-symbols-outlined");
        icon.textContent = "menu";
      });
    });
  }

  // --- WhatsApp Quote Integration ---
  const quoteButtons = document.querySelectorAll(".quote-btn");
  const whatsappNumber = "260970000000"; // Replace with actual WhatsApp Number

  quoteButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const productName = button.getAttribute("data-product");
      if (productName) {
        const message = `Hi GenuinePro, I am interested in a bulk quote for ${productName}.`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        window.open(whatsappUrl, "_blank");
      }
    });
  });

  // --- Scroll Reveal & Stagger Animation ---
  const revealElements = document.querySelectorAll(".reveal, .stagger-parent");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          // Trigger counters if it's the stats section
          if (entry.target.querySelector(".counter")) {
            const counters = entry.target.querySelectorAll(".counter");
            counters.forEach(countUp);
          }
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // --- Counter Animation ---
  function countUp(el) {
    const target = +el.getAttribute("data-target");
    const count = +el.innerText;
    const speed = 200; // Lower is slower
    const increment = target / speed;

    if (count < target) {
      el.innerText = Math.ceil(count + increment);
      setTimeout(() => countUp(el), 10);
    } else {
      el.innerText = target + (target > 50 ? "+" : "");
    }
  }

  // --- Add Page Load Class ---
  document.body.classList.add("page-load");

  // --- Set Active Nav Link Based on URL ---
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navItems = document.querySelectorAll(".nav-links a");

  navItems.forEach((link) => {
    const linkPath = link.getAttribute("href");
    if (linkPath === currentPath) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
