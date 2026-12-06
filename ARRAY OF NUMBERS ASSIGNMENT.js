const myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
// Q1
console.log(myNumbers[0]);
console.log(myNumbers[myNumbers.length - 1]);

// Q2
myNumbers.push(55);
console.log(myNumbers);

// Q3
myNumbers.shift();
console.log(myNumbers);

// Q4
myNumbers.unshift(5);
console.log(myNumbers);

// Q5
myNumbers.forEach(function (number) {
  console.log(number * 3);
});

// Q6
const doubledNumbers = myNumbers.map(function (number) {
  return number * 2;
});

console.log(doubledNumbers);

// Q7
const numbersGreaterThan25 = myNumbers.filter(function (number) {
  return number > 25;
});

console.log(numbersGreaterThan25);

// Q8
const firstNumberGreaterThan30 = myNumbers.find(function (number) {
  return number > 30;
});

console.log(firstNumberGreaterThan30);

// Q9
const firstIndexGreaterThan30 = myNumbers.findIndex(function (number) {
  return number > 30;
});

console.log(firstIndexGreaterThan30);

// Q10
console.log(myNumbers);
console.log(myNumbers.length);




