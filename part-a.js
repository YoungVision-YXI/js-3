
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