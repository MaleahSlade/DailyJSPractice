// 1.

// Function name: lastItem
// Task: Return the last item in an array.
// Parameters: items (an array)
// Returns: The last item in the array
// Example: lastItem(["red", "green", "blue"]) returns "blue"

// Hint: the last item's position is one less than the array's length.

let colors = ["purple", "pink", "green", "blue", "yellow", "red", "white", "black"];

function lastItem(arr, item) {
    return arr.at(item);
}

console.log(lastItem(colors, -1));
console.log(lastItem(colors, -2));
console.log(lastItem(colors, 0));
console.log(lastItem(colors, 2));
console.log(lastItem(colors, 4));

// 2.

// Function name: shout
// Task: Turn a piece of text into all capital letters and add an exclamation mark at the end.
// Parameters: text (a string)
// Returns: A new string in uppercase that ends with !
// Example: shout("hello there") returns "HELLO THERE!"

// Hint: strings have a built-in method for making them uppercase.

function shout(text) {
     return (text.toUpperCase() + "!");
}

console.log(shout("hello there"));
console.log(shout("give me the loot"));
console.log(shout("making my way downtown, walking fast"));

// 3.

// Function name: hasItem
// Task: Check whether an array contains a certain value.
// Parameters: items (an array), target (the value to look for)
// Returns: true if target is in the array, otherwise false
// Example: hasItem(["cat", "dog", "bird"], "dog") returns true, and hasItem(["cat", "dog", "bird"], "fish") returns false

// Hint: arrays have a method that answers exactly this question, so you don't need a loop.


let names = ["Maleah", "Titus", "Christopher", "Tanya", "Mark", "Jordan", "Carol", "Leroy"];

function hasItem(arr, item) {
    return arr.includes(item);
}

console.log(hasItem(names, "Maleah"));
console.log(hasItem(names, "Tom"));
console.log(hasItem(names, "Titus"));
console.log(hasItem(names, "Mary"));