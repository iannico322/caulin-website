 const btn = document.getElementById("button1");
 let header1 = document.getElementById("dot1");
let image1 = document.getElementById("image1");

 btn.addEventListener("click", function() {
     header1.textContent = " You clicked the button!";
     image1.src = "./images.jpg";
 });