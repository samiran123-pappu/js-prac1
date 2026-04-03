// 1. Create an empty Set
const skills = new Set();

// 2. Fill the Set
skills.add("JavaScript");
skills.add("HTML");
skills.add("CSS");
skills.add("JavaScript"); // This duplicate will be ignored automatically

console.log(skills); // Set(3) {"JavaScript", "HTML", "CSS"}