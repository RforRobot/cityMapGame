// Listeners
document.addEventListener("keydown", keyDownHandler);
document.addEventListener("keyup", keyUpHandler);

function keyDownHandler(event) {
    console.log("Event.code " + event.code + " key is down.");
}

function keyUpHandler(event) {
    console.log("Event.code " + event.code + " key is up.");
}