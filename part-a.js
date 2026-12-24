
// א1
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function reverseText(text) {
  let reversed = "";
  for (const ch of text) {
    reversed = ch + reversed;
  }
  return reversed;
}

function getUserName(email) {
  const atIndex = email.indexOf("@");
  return email.slice(0, atIndex).toLowerCase();
}

console.log(capitalize("hello"));
console.log(reverseText("shalom"));
console.log(getUserName("Rachel.Cohen@Mail.com"));


// א2
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
let maxRoll = 1;
let minRoll = 6;
let sumRolls = 0;

for (let i = 0; i < 5; i++) {
  const roll = randomBetween(1, 6);
  console.log(roll);
  maxRoll = Math.max(maxRoll, roll);
  minRoll = Math.min(minRoll, roll);
  sumRolls += roll;
}
const avgRoll = Math.round((sumRolls / 5) * 100) / 100;
console.log("הגבוה ביותר:", maxRoll, "הנמוך ביותר:", minRoll, "ממוצע:", avgRoll);