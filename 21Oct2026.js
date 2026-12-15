// 1.

// Function name: getLastItem
// Task: Return the last item in an array.
// Parameters: items (an array)
// Returns: The last item in the array
// Example: getLastItem(["red", "green", "blue"]) returns "blue"

// Hint: the last item sits at index items.length - 1.

let items = ["red", "green", "purple", "pink", "blue"];

function getLastItem(index) {
    return items.at(index);
}

console.log(getLastItem(-1));

// 2.

// Function name: shoutText
// Task: Turn a string into all capital letters and add an exclamation mark at the end.
// Parameters: text (a string)
// Returns: The new string, in capitals, ending with !
// Example: shoutText("hello") returns "HELLO!"

// Hint: strings have a .toUpperCase() method.

    function shoutText(text) {
        return (text.toUpperCase() + "!");
    }

    console.log(shoutText("maleah"));
     console.log(shoutText("titus"));
      console.log(shoutText("New York Liberty"));

// 3.

// Function name: hasItem
// Task: Check whether an array contains a given value.
// Parameters: list (an array), item (the value to look for)
// Returns: true if the item is in the array, otherwise false
// Example: hasItem(["apple", "pear"], "pear") returns true, and hasItem(["apple", "pear"], "plum") returns false

// Hint: arrays have an .includes() method, so no loop is needed.

let fruits = ["apple", "pear", "grape", "watermelon", "kiwi", "mango"]

function hasItem(arr, item) {
    return arr.includes(item);
}

console.log(hasItem(fruits, "blueberry"));
console.log(hasItem(fruits, "watermelon"));
console.log(hasItem(fruits, "kiwi"));
console.log(hasItem(fruits, "lemon"));