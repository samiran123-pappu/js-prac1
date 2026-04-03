let message = ""; // Empty start

message += "Hello";
message += " ";
message += "Samiran";

console.log(message); // "Hello Samiran"

{
  let word = "bengali";
  word.toUpperCase(); // This does NOTHING to 'word'
  console.log(word); // Still "bengali"

  word = word.toUpperCase(); // This WORKS
  console.log(word); // "BENGALI"
}
