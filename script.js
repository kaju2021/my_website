// Animated counters
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = target / 200;
    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
});

// Testimonials carousel
let currentTestimonial = 0;
const testimonials = document.querySelectorAll(".testimonial");
setInterval(() => {
  testimonials[currentTestimonial].classList.remove("active");
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  testimonials[currentTestimonial].classList.add("active");
}, 4000);

// Gallery images (admin-friendly)
const galleryImages = [
  "classroom1.jpg",
  "classroom2.jpg",
  "classroom3.jpg"
];
const galleryGrid = document.getElementById("galleryGrid");
if (galleryGrid) {
  galleryImages.forEach(img => {
    const imageElement = document.createElement("img");
    imageElement.src = "images/gallery/" + img;
    galleryGrid.appendChild(imageElement);
  });
}

// FAQ accordion
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach(q => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});
