// This section selects all the elements from the HTML so they can be used in JavaScript.

// This variable stores the form element so we can detect when it is submitted.
let registrationForm = document.querySelector("#registrationForm");

// This variable stores the input field where the user enters their name.
let nameInput = document.querySelector("#name");

// This variable stores the paragraph where the confirmation message will be displayed.
let messageOutput = document.querySelector("#message");


// This section handles the form submission functionality.

// This event listener waits for the form to be submitted.
registrationForm.addEventListener("submit", function(event) {

    // This line prevents the default form submission (page refresh).
    event.preventDefault();

    // This line gets the value entered by the user in the name input field.
    let userName = nameInput.value;

    // This condition checks if the name field is empty.
    if (userName === "") {

        // This line displays a message asking the user to enter their name.
        messageOutput.textContent = "Please enter your name.";

    } else {

        // This line displays a personalized confirmation message using the entered name.
        messageOutput.textContent = "Thank you, " + userName + "! You have registered.";
    }
});