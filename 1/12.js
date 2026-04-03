const numObj = new Number(42);

console.log(numObj); // [Number: 42]
console.log(typeof numObj); // "object"

{
  const primitive = 42;
  const object = new Number(42, 5);

  console.log(primitive == object); // true  (Loose equality checks value)
  console.log(primitive === object); // false (Strict equality checks TYPE)
}

{
  const strObj = new String("Arjuna", "t", "b", "c");

  console.log(strObj); // [String: 'Arjuna']
  console.log(typeof strObj); // "object"
}
