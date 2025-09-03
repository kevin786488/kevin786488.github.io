// This file contains the JavaScript code that adds functionality to the buttons in the color sections application.

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.color-section');

    sections.forEach((section, index) => {
        section.addEventListener('click', () => {
            alert(`Section ${index + 1} clicked!`);
        });
    });
});