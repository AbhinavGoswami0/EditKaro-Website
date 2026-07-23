const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

/* TOAST */

const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    document.body.classList.toggle("menu-open");
  });
}

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});
/* PORTFOLIO FILTER */

const filterButtons = document.querySelectorAll(".filter-buttons button");
const portfolioCards = document.querySelectorAll(".portfolio-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    portfolioCards.forEach((card) => {
      if (filter === "all" || card.dataset.category === filter) {
        card.style.display = "block";

        setTimeout(() => {
          card.style.opacity = "1";
          card.style.transform = "scale(1)";
        }, 50);
      } else {
        card.style.opacity = "0";
        card.style.transform = "scale(.9)";

        setTimeout(() => {
          card.style.display = "none";
        }, 300);
      }
    });
  });
});
/* COUNTER ANIMATION */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = +counter.dataset.target;

      let current = 0;

      const increment = target / 80;

      const updateCounter = () => {
        if (current < target) {
          current += increment;

          counter.textContent = Math.ceil(current);

          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target + "+";
        }
      };

      updateCounter();

      counterObserver.unobserve(counter);
    });
  },
  {
    threshold: 0.5,
  },
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});
//  SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");

        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* BACK TO TOP*/

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      message: document.getElementById("message").value,
    };

    try {
      const response = await fetch(
    "https://script.google.com/macros/s/AKfycbwKnxFjaHmswqW8NRuFvnqxSJGthHln58gN2dJ8MUif-kljytNrOuo0ySQ9LW0pvqtb/exec",
    {
        method: "POST",

        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },

        redirect: "follow",

        body: JSON.stringify(formData)
    }
);

      if (response.ok) {
        showToast("✅ Message sent successfully!");
        contactForm.reset();
      } else {
        showToast("❌ Something went wrong.");
      }
    } catch (error) {
      showToast("⚠️ Network Error");
      console.error(error);
    }

    submitBtn.textContent = "Send Message";
    submitBtn.disabled = false;
  });
}


/* NEWSLETTER */

const newsletterForm = document.getElementById("newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("newsletter-email").value;

        try {

            const response = await fetch(
                "https://script.google.com/macros/s/AKfycbwKnxFjaHmswqW8NRuFvnqxSJGthHln58gN2dJ8MUif-kljytNrOuo0ySQ9LW0pvqtb/exec",
                {
                    method: "POST",
                    body: JSON.stringify({
                        type: "newsletter",
                        email: email
                    })
                }
            );

            console.log("Status:", response.status);

const result = await response.text();
console.log(result);

if (response.ok) {
    showToast("🎉 Thank you for subscribing!");
    newsletterForm.reset();
} else {
    showToast("❌ Subscription failed.");
}

        } catch (error) {

            showToast("⚠️ Network Error");
            console.error(error);

        }

    });

}
/* LOADER */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("hide");
      document.body.style.overflowY = "auto";
    }, 1000);
  }
});
