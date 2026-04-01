// ------------------------
// LOGIN VALIDATION
// ------------------------
function validateLogin() {
  const email = document.getElementById("email")?.value.trim() || "";
  const password = document.getElementById("password")?.value || "";
  const confirm = document.getElementById("confirm")?.value || "";

  if (confirm && password !== confirm) {
    alert("Password and Confirm Password do not match!");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters!");
    return false;
  }

  alert("Login successful!");
  return true;
}

// ------------------------
// GENERIC FORM VALIDATION
// ------------------------
function validateForm() {
  const name = document.getElementById("name")?.value.trim() || "";
  const email = document.getElementById("email")?.value.trim() || "";
  const gender = document.querySelector('input[name="gender"]:checked');

  // Clear previous errors
  if (document.getElementById("nameError")) document.getElementById("nameError").innerHTML = "";
  if (document.getElementById("emailError")) document.getElementById("emailError").innerHTML = "";
  if (document.getElementById("genderError")) document.getElementById("genderError").innerHTML = "";

  let isValid = true;

  if (!name) {
    document.getElementById("nameError").innerHTML = "Name is required";
    isValid = false;
  }

  if (!email) {
    document.getElementById("emailError").innerHTML = "Email is required";
    isValid = false;
  }

  if (!gender) {
    document.getElementById("genderError").innerHTML = "Please select gender";
    isValid = false;
  }

  return isValid;
}

// ------------------------
// SLIDER VALUE DISPLAY
// ------------------------
const slider = document.getElementById("days");
const output = document.getElementById("dayValue");

if (slider && output) {
  output.innerHTML = slider.value;
  slider.oninput = () => output.innerHTML = slider.value;
}

// ------------------------
// TOOLTIP & POPOVER INITIALIZATION
// ------------------------
document.addEventListener("DOMContentLoaded", () => {
  const tooltipTriggerList = [...document.querySelectorAll('[data-bs-toggle="tooltip"]')];
  tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));

  const popoverTriggerList = [...document.querySelectorAll('[data-bs-toggle="popover"]')];
  popoverTriggerList.forEach(el => new bootstrap.Popover(el));
});

// ------------------------
// LIGHTBOX MODAL FOR CAROUSEL IMAGES
// ------------------------
const carouselImages = document.querySelectorAll('.carousel-item img');
const lightboxModalEl = document.getElementById('lightboxModal');

if (lightboxModalEl) {
  const lightboxModal = new bootstrap.Modal(lightboxModalEl);
  const modalImage = document.getElementById('modalImage');

  // Click carousel image
  carouselImages.forEach(img => {
    img.addEventListener('click', () => {
      modalImage.src = img.src;
      lightboxModal.show();
    });
  });

  // Click thumbnails
  const thumbnails = document.querySelectorAll('.thumb');
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      modalImage.src = thumb.src;
      lightboxModal.show();
    });
  });
}

function validateLogin() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  // Check if passwords match
  if (password !== confirm) {
    alert("Password and Confirm Password do not match!");
    return false;
  }

  // Check password length
  if (password.length < 6) {
    alert("Password must be at least 6 characters!");
    return false;
  }

  // If all validations pass
  alert("Login successful!");
  window.location.href = "home.html"; // Redirect to home.html
  return false; // Prevent default form submission
}

document.getElementById("showPassword").addEventListener("change", function() {
  const password = document.getElementById("password");
  const confirm = document.getElementById("confirm");
  if (this.checked) {
    password.type = "text";
    confirm.type = "text";
  } else {
    password.type = "password";
    confirm.type = "password";
  }
});

function validateForm() {
  // Example validation (you can add your own checks)
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();

  if (name === "") {
    alert("Please enter your name!");
    return false; // prevent form submission
  }

  if (email === "") {
    alert("Please enter your email!");
    return false; // prevent form submission
  }

  // If all validations pass
  alert("Form has been submitted!");
  return true; // allow form submission
}