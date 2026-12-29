<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>

<!-- JAVASCRIPT -->


function toggleMenu() {

    document.getElementById("navbar")
    .classList.toggle("show");

}

document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", function() {

        document.getElementById("navbar")
        .classList.remove("show");

  
    });

});

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting BEYDAN!");

    this.reset();

});

</body>
</html>