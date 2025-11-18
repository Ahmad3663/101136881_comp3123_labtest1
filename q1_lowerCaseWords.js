
// Function that takes a mixed array and returns a Promise
// - filters non-strings
// - lowercases remaining words
const lowerCaseWords = (mixedArray) => {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(mixedArray)) {
      return reject(new Error("Input must be an array"));
    }

    const stringItems = mixedArray
      .filter((item) => typeof item === "string")
      .map((str) => str.toLowerCase());

    if (stringItems.length === 0) {
      return reject(new Error("No string elements found in the array"));
    }

    resolve(stringItems);
  });
};

// Example input
const input = ["Hello", 123, "WORLD", true, "JavaScript", null];

// Call the function and show output
lowerCaseWords(input)
  .then((result) => {
    console.log("Input:", input);
    console.log("Output:", result);
  })
  .catch((err) => {
    console.error("Error:", err.message);
  });

// Export for testing if needed
module.exports = { lowerCaseWords };