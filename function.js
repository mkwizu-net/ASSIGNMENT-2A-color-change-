// Change background color based on button clicked
function setColor(color) {
    document.body.style.backgroundColor = color;
}

// Set random background color
function randomColor() {
    const colors = ['brown', 'blue', 'purple'];
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[randomIndex];
}
