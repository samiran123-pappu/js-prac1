// 1. Create an empty Map
const userMap = new Map();

// 2. Fill the Map
userMap.set("name", "Samiran");
userMap.set("isLearning", true);
userMap.set(101, "User ID"); // Keys can be numbers too!

console.log(userMap.get("name")); // "Samiran"