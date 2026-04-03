console.log("\n1------------------------------");

{
  const warrior = { name: "Arjuna", weapon: "Bow" };

  // Mutation: Changing a property directly
  warrior.weapon = "Gandiva";

  // Mutation: Adding a new property
  warrior.charioteer = "Krishna";

  console.log(warrior);
  // { name: "Arjuna", weapon: "Gandiva", charioteer: "Krishna" }
}

console.log("\n2------------------------------");

{
  const colors = ["Red", "Green"];

  // Mutation: Changing by index
  colors[0] = "Crimson";

  // Mutation: Using a method to add to the end
  colors.push("Blue");

  console.log(colors); // ["Crimson", "Green", "Blue"]
}

console.log("\n3------------------------------");
{
  const scores = new Map();

  // Mutation: Adding data
  scores.set("Samiran", 100);
  scores.set("Pappu", 90);

  // Mutation: Updating data (Overwrites the old value)
  scores.set("Samiran", 105);

  console.log(scores.get("Samiran")); // 105
}

console.log("\n4------------------------------");
{
  const uniqueIds = new Set([1, 2]);

  // Mutation: Adding a value
  uniqueIds.add(3);

  // Mutation: Removing a value
  uniqueIds.delete(1);

  console.log(uniqueIds); // Set(2) { 2, 3 }
}

console.log("\n5------------------------------");

{
  let originalArray = [1, 2];
  let copyArray = originalArray; // They both point to the SAME spot in memory

  copyArray.push(3); // Mutating the copy...

  console.log(originalArray); // [1, 2, 3] <-- The original changed too!
}
