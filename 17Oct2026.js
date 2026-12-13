// 1.
// Function name: isEven
// Task: Check whether a number is even, meaning it divides by 2 with nothing left over.
// Parameters: number (a whole number)
// Returns: true if the number is even, otherwise false
// Example: isEven(8) returns true, and isEven(7) returns false
// Hint: the remainder operator % gives you what's left over after dividing.

// Takes one number (num) and tells us if it is even.
function isEven(num) {
    // % gives the remainder after dividing. An even number divided by 2
    // leaves a remainder of 0, so we check for exactly 0 with ===.
    if (num % 2 === 0) {
        return true;    // the real true, with no quotes
    } else {
        return false;   // the real false, with no quotes
    }
}

console.log(isEven(8));  // true  (8 % 2 is 0)
console.log(isEven(7));  // false (7 % 2 is 1)


// 2.
// Function name: pickSmallest
// Task: Take three numbers and give back the smallest one.
// Parameters: a, b, c (three numbers)
// Returns: The smallest of the three numbers
// Example: pickSmallest(9, 4, 6) returns 4
// Hint: try comparing two numbers first, then compare the winner with the third.


function pickSmallest(a, b, c) {
    // Start by assuming a is the smallest.
    let smallest = a;

    // If b is smaller than our current smallest, b takes over.
    if (b < smallest) {
        smallest = b;
    }

    // If c is smaller than our current smallest, c takes over.
    if (c < smallest) {
        smallest = c;
    }

    return smallest;
}

console.log(pickSmallest(9, 4, 6));  // 4
console.log(pickSmallest(5, 1, 3));  // 1
console.log(pickSmallest(4, 4, 9));  // 4

// 3.
// Function name: printStars
// Task: Use a loop to build a string made of a given number of star characters in a row.
// Parameters: count (a whole number, 0 or more)
// Returns: A string with that many * characters
// Example: printStars(4) returns "****", and printStars(0) returns ""
// Hint: start with an empty string, then add one * each time the loop runs.


// 3. printStars
// Takes a number and builds a string with that many stars.
function printStars(count) {
    let stars = "";   // start with an empty string

    // The loop runs count times. i starts at 0 and goes up by 1 each lap,
    // stopping once i is no longer less than count.
    // Each lap adds one "*" onto the end of stars.
    for (let i = 0; i < count; i++) {
        stars = stars + "*";
    }

    // If count is 0, the loop never runs, so stars stays "" (empty).
    // That's the right answer, so no special case is needed.
    return stars;
}

console.log(`"${printStars(4)}"`);  // "****"
console.log(`"${printStars(0)}"`);  // ""  (quotes added so you can see it's empty)