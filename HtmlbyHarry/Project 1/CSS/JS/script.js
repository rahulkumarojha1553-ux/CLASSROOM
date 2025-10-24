// script.js

document.addEventListener("DOMContentLoaded", () => {
    const input = document.querySelector("input");

    input.addEventListener("focus", () => {
        console.log("User started typing in the search box.");
    });

    input.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            const query = input.value.trim();
            if (query) {
                alert(`Searching for "${query}"...`);
            } else {
                alert("Please enter a search term.");
            }
        }
    });
});
// This script listens for focus and keypress events on the input field.
// When the input field is focused, it logs a message to the console.