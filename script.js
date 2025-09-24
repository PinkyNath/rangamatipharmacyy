// Buy Now Click Simulation
document.addEventListener("DOMContentLoaded", function() {
  const buyButtons = document.querySelectorAll(".btn-buy");
  buyButtons.forEach(btn => {
    btn.addEventListener("click", function() {
      alert("Thank you! This product has been added to your cart (Simulation).");
    });
  });

  // Prescription Upload Simulation
  const prescriptionForm = document.getElementById("prescriptionForm");
  if(prescriptionForm){
    prescriptionForm.addEventListener("submit", function(e){
      e.preventDefault();
      alert("Prescription submitted successfully! (Simulation)");
      prescriptionForm.reset();
    });
  }
});
