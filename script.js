// Navbar Toggle

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Contact Form Validation

const form = document.getElementById("contactForm");

if(form){

  form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if(name === "" || email === ""){
      alert("Name and Email are required");
      return;
    }

    if(!email.includes("@")){
      alert("Please enter a valid email");
      return;
    }

    alert("Form submitted successfully!");
  });

}