// Question 1

// Function name: canEnterClub
// Task: Decide whether someone can enter a club. They must be 18 or older, and they must have a ticket.
// Parameters: age (number), hasTicket (true or false)
// Returns: true if the person is 18 or older and has a ticket, otherwise false
// Example: canEnterClub(20, true) returns true, and canEnterClub(20, false) returns false

// Hint: you need two checks, and both must be true at once. Look at &&.

function canEnterClub(age, hasTicket) {
    let status = "true";
    if (age >= 18 && hasTicket === "true") {
        status = "true";
    }
    if (age < 18 && hasTicket === "true") {
        status = "false";
    }
    if (age > 18 && hasTicket === "false") {
        status = "false";
    }
    if (age < 18 && hasTicket === "false") {
        status = "false";
    }
    return status;
};

canEnterClub();
console.log(canEnterClub(12, "true"));
console.log(canEnterClub(18, "true"));
console.log(canEnterClub(29, "false"));
console.log(canEnterClub(29, "true"));

// Question 2

// Function name: addRepeatedly
// Task: Start at 0 and add number to a running total, times times. This is multiplication done with a loop.
// Parameters: number (number), times (number)
// Returns: The final total
// Example: addRepeatedly(4, 3) returns 12 (because 4 + 4 + 4 = 12)

// Hint: make a total variable that starts at 0. Then use a loop that runs times times and adds number to total each time.
function addRepeatedly (number, times) {
    let total = 0;
    for (let i = 0; i < times; i++)
        total = total + number;
  return total;
}


console.log(addRepeatedly(4, 3));
console.log(addRepeatedly(0, 3));
console.log(addRepeatedly(12, 3));


// Question 3

// Function name: isDivisibleBy
// Task: Check whether one number divides evenly into another, with nothing left over.
// Parameters: number (number), divisor (number)
// Returns: true if number divides evenly by divisor, otherwise false
// Example: isDivisibleBy(10, 5) returns true, and isDivisibleBy(10, 3) returns false

// Hint: the remainder operator % gives what's left over after dividing. If nothing is left over, it divides evenly.

function isDivisibleBy(number, divisor) {
    let divisible = "true"
    if (number % divisor === 0) {
        divisible = "true";
    }
    else {
        divisible = "false";
    } return divisible;
}

console.log(isDivisibleBy(12, 6));
console.log(isDivisibleBy(12, 3));
console.log(isDivisibleBy(21, 2));

