console.log("\n");

{
  let name = "Samiran";
  name[0] = "P";
  console.log(name); // "Samiran" (No change)
}

console.log("1-----------------------\n");

{
  let age = 25;
  // There is no method like age.setValue(26)
  age = 26; // This is REPLACEMENT, not mutation.
  console.log(age); // 26
}

console.log("2-----------------------\n");

{
  let isLearning = true;
  isLearning[0] = "f"; // Does nothing
  console.log(isLearning); // true
}

console.log("3-----------------------\n");

{
  let bigNum = 100n;
  bigNum + 1n; // This creates a NEW BigInt (101n)
  console.log(bigNum); // Still 100n
}

console.log("4-----------------------\n");

{
  const id = Symbol("user");
  id.description = "admin"; // Attempting to change the label
  console.log(id.description); // "user" (The original description is read-only)
}


console.log("5-----------------------\n");
{
    let empty = null;
empty = "something"; // Replacement
console.log(empty); // "something"
}