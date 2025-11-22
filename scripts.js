window.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("newsletter-form");
    const emailInput = document.getElementById("email");
    const msg = document.querySelector(".message");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = emailInput.ariaValueMax.trim();

        if (email === "") {
            msg.textContent = "Please enter a valid email address.";
            return;
        }

        msg.textContent = `Thank you! Your email address ${email} has been added to our mailing list!`;
        emailInput.value = "";
        
    });
});