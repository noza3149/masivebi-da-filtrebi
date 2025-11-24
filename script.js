const languages = [
  "react",
  "javascript",
  "python",
  "java",
  "ruby",
  "css",
  "html",
  "golang",
];

languages
  .filter((word) => word.length > 6)
  .map((word) => word + " is Cool")
  .forEach((word) => console.log(word));

const arr = [
  "apple",
  "hello",
  "world",
  "javascript",
  "code",
  "education",
  "programming",
  "dog",
];

function countVowels(word) {
  let count = 0;
  word = word.toLowerCase();
  for (let i = 0; i < word.length; i++) {
    let letter = word[i];
    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      count++;
    }
  }
  return count;
}

arr
  .filter((word) => countVowels(word) > 3)
  .map((word) => `${word} (${countVowels(word)} vowels)`)
  .forEach((word) => console.log(word));

const words = [
  "racecar",
  "hello",
  "level",
  "world",
  "madam",
  "javascript",
  "civic",
  "test",
];
function isPalindrome(word) {
  let reversed = "";

  for (let i = word.length - 1; i >= 0; i--) {
    reversed = reversed + word[i];
  }
  return word === reversed;
}

words.filter((word) => isPalindrome(word)).forEach((word) => console.log(word));
