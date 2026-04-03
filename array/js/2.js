{
  const fruits = ["Banana", "Orange", "Apple", "Mango"];
  let text = "";
  for (let i = 0; i < fruits.length; i++) {
    text += fruits[i] + " ";
  }
  console.log(text);
}

console.log("0-----------------------\n");

{
  const fruits = ["Banana", "Orange", "Apple", "Mango"];
  let text = "";
  fruits.forEach(myFunction);
  text += " ";

  function myFunction(value) {
    text += value + " ";
  }
  console.log(text);
}
console.log("1-----------------------\n");

{
  const a = ["a", "b", "c", "d"];
  let b = a.push("f");
  console.log(a);
  console.log(b);
}

console.log("2-----------------------\n");
{
  const a = ["a", "b", "c", "d"];

  a[a.length + 5] = "f";
  console.log(a);
}

console.log("3-----------------------\n");

{
  const a = [];
  a[0] = "a";
  a[1] = 1;
  console.log(a);
}

console.log("4-----------------------\n");

{
  const person = [];
  person[0] = "a";
  person[1] = 1;
  person["firstName"] = "John";
  person["lastName"] = "Doe";
  person["age"] = 46;
  console.log(person);
  console.log(typeof person);
}

console.log("5-----------------------\n");

{
  const person = [];
  person[0] = "a";
  person[1] = person.length;
  console.log(person);
}
{
  const person = {
    firstName: "John",
    lastName: "Doe",
    age: 46,
    eyeColor: "blue",
  };
  console.log(person["firstName"]);
}
console.log("6-----------------------\n");

{
  const a = ["a", "n", "c", "d"];
  const b = new Array("a", "n", "c", "d");
  console.log(a);
  console.log(b);
}

console.log("7-----------------------\n");
{
  const a = [40];
  const b = new Array(40);
  console.log(a);
  console.log(b);
  console.log(a.length);
  console.log(b.length);
}

console.log("8-----------------------\n");

{
  const a = [40];
  console.log(typeof a);
  console.log(Array.isArray(a));
  console.log(a instanceof Array);
}

console.log("9-----------------------\n");

{
  const a = {
    name: "John",
    age: 46,
    cars: [
      { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
      { name: "BMW", models: ["320", "X3", "X5"] },
      { name: "Fiat", models: ["500", "Panda"] },
    ],
  };
  console.log(a.cars);
  let x = "";
  for (let i in a.cars) {
    x += " " +  a.cars[i].name + ": ";
    for (let j in a.cars[i].models) {
      x += a.cars[i].models[j] + " ";
    }
  }
    console.log(x);
}
