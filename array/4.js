const fruits = ["Banana", "Orange", "Apple", "Mango"];


let text = "";


let a = (fruit) => text += `${fruit} `;
fruits.forEach(a);
console.log(text);