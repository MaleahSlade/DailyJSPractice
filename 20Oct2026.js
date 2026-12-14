// Welcome to Week 3! This week we're working with arrays and strings. Everything is small, one idea at a time.

// Beginner Checklist
// 1. Read the task slowly, twice.
// 2. Name the inputs (your parameters).
// 3. Name the output (what you return).
// 4. Work the example by hand, with no code yet.
// 5. Write the function header: function name(params) {
// 6. Write the body, one small step at a time.
// 7. return the result.
// 8. Test with the example from the task.
// 9. Test one more case of your own.

// Question 1

// Function name: getLastItem
// Task: Return the last item in an array.
// Parameters: items, an array
// Returns: the last item in the array
// Example: getLastItem(["red", "green", "blue"]) returns "blue"
// Hint: the last item sits at index items.length - 1.

function getLastItem(arr) {
    return arr.at(-1);
}

console.log(getLastItem(["cat", "dog", "pig"]));

// Question 2

// Function name: makeLoud
// Task: Turn a word into uppercase letters and add an exclamation mark at the end.
// Parameters: word, a string
// Returns: a new string in uppercase with ! on the end
// Example: makeLoud("hello") returns "HELLO!"
// Hint: strings have a .toUpperCase() method, and you can join strings with +.
    function makeLoud(word) {
        return word.toUpperCase() + "!";
    }

    console.log(makeLoud("dog"));
    console.log(makeLoud("titus"));
    console.log(makeLoud("dog"));
    console.log(makeLoud("dog"));
// Question 3

// Function name: hasItem
// Task: Check whether an array contains a certain value.
// Parameters: list, an array, and item, the value to look for
// Returns: true if the item is in the array, otherwise false
// Example: hasItem(["cat", "dog", "bird"], "dog") returns true, and hasItem([1, 2, 3], 7) returns false
// Hint: arrays have a handy .includes() method, so no loop is needed.

// You've got this. Take it one step at a time. If you'd like feedback, reply with your code and I'll take a look!

let pets = ["cats", "dogs", "birds", "lizards"];

function hasItem(arr, item) {
    return arr.includes(item);
}

console.log(hasItem(pets, "cats"));
console.log(hasItem(pets, "lizards"));
console.log(hasItem(pets, "puppies"));