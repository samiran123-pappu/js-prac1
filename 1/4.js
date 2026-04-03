const warrior = {
  name: "Arjuna",
  weapon: "Gandiva",
  charioteer: "Krishna",
  isArcher: true,
};

// Accessing:
console.log(warrior.name); // "Arjuna"
console.log(warrior)

{
  const bengaliDictionary = new Map([
    ["Ami", "I"],
    ["Tumi", "You"],
    ["Bhalo", "Good"],
  ]);

  // Accessing:
  console.log(bengaliDictionary.get("Ami")); // "I"\
  console.log(bengaliDictionary)
}

{
  const uniqueSkills = new Set(["JavaScript", "HTML", "CSS", "JavaScript"]);

  // Accessing (Checking):
  console.log(uniqueSkills.has("HTML")); // true
  console.log(uniqueSkills.size); // 3 (The duplicate "JavaScript" was removed)

  console.log(uniqueSkills);
}
