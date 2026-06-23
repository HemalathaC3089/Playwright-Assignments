function checknumbertype(num) {
     if (num > 0) {
    result = "The number is positive";
  } else if (num < 0) {
    result = "The number is negative";
  } else if (num === 0) {
    result = "The number is zero";
  }

  return result;
}
console.log("Input: 15 -> " + checknumbertype(15))
console.log("Input: -9 -> " + checknumbertype(-9))
console.log("Input: 0 -> " + checknumbertype(0))