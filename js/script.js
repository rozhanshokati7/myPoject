"use strict";

// انتخاب تصاویر اسلایدر
const slides = document.querySelectorAll(".slider img");

// انتخاب دکمه‌ها
const prevButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");

// شماره تصویر فعلی
let index = 0;

// نمایش تصویر موردنظر
const showSlide = () => {
  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");
};

// رفتن به تصویر بعدی
const nextSlide = () => {
  index++;

  if (index >= slides.length) {
    index = 0;
  }

  showSlide();
};

// رفتن به تصویر قبلی
const prevSlide = () => {
  index--;

  if (index < 0) {
    index = slides.length - 1;
  }

  showSlide();
};

// تایمر خودکار
let slider = setInterval(nextSlide, 5000);

// کلیک روی دکمه بعدی
nextButton.addEventListener("click", () => {
  nextSlide();

  clearInterval(slider);
  slider = setInterval(nextSlide, 5000);
});

// کلیک روی دکمه قبلی
prevButton.addEventListener("click", () => {
  prevSlide();

  clearInterval(slider);
  slider = setInterval(nextSlide, 5000);
});
