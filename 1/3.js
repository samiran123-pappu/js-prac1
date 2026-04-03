const roles = new Map();

// ADD
roles.set("admin", "Alice");
roles.set(1, "Guest"); // Numbers as keys!

// ACCESS
console.log(roles.get("admin")); // "Alice"
console.log(roles.get(1));       // "Guest"
console.log(roles.has("admin")); // true (checks if key exists)