const elementMetadata = new WeakMap();
let button = document.querySelector('#submit-btn');

// Attach some data to the button
elementMetadata.set(button, { clickedCount: 0 });

// If the button is removed from the DOM and 'button' is set to null...
button = null; 
// The metadata is automatically wiped from memory by the engine.
console.log(elementMetadata); 