const user = { name: "Samiran" };

// ADD
user.age = 25;              // Dot notation
user["location"] = "India"; // Bracket notation (good for dynamic keys)

// ACCESS
console.log(user.name);     // "Samiran"
console.log(user["age"]);   // 25