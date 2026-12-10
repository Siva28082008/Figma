document.getElementById("eventForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").innerText =
        "Registration Successful!";

    this.reset();
});