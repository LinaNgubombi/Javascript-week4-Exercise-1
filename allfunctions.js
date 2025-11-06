function multiply (a, b ,c)
{if (a===b||b===c||a===c)
{ return "Arguments must Not be the same number."; }
return a * b * c; }

const convertToSeconds = function(minutes)
{ return minutes * 60; }

function fahrenheitToCelsius(fahrenheit)
{ return (fahrenheit - 32) * 5 / 9; }

function reverseString(str)
{ return str.split("").reverse().join(""); }

function CountVowels(str)
{ let vowels = "aeiouAEIOU";
let count = 0;

for (let char of str)
{ if (vowels.includes(char))
{ count++; } }
return count; }

function isPrime(num)
{ if (num <= 1) return false;
for (let i = 2; i <= Math.sqrt(num); i++)
{ if (num % i === 0)
{ return false; } }

return true; }





