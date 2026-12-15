const form = document.getElementById("signupForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("message").textContent =
        "Thank you, " + name + "! Your sign-up was successful.";

    form.reset();
});