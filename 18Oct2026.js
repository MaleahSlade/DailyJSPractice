// 1.
// Function name: absoluteDifference
// Task: Find how far apart two numbers are, no matter which one is bigger.
// Parameters: a (number), b (number)
// Returns: A number that is never negative.
// Example: absoluteDifference(3, 10) returns 7, and absoluteDifference(10, 3) also returns 7.
// Hint: use an if statement to decide which number to subtract from which.

function absoluteDifference(a, b) {
    let difference = 0
    if (a > b) {
        difference = a - b;
    }
    if (b > a) {
        difference = b - a 
    }
    return difference;
};

absoluteDifference();
console.log(absoluteDifference(20, 10));
console.log(absoluteDifference(-11, 45));


// 2.
// Function name: isOlderThan
// Task: Check whether the first person is older than the second person.
// Parameters: ageA (number), ageB (number)
// Returns: true if ageA is greater than ageB, otherwise false.
// Example: isOlderThan(30, 25) returns true, and isOlderThan(20, 20) returns false.
// Hint: a single comparison does the whole job.

function isOlderThan(ageA, ageB) {
    let oldest = ageA;

    if (ageA > ageB) {
        oldest = "TRUE";
    }
    if (ageA < ageB) {
        oldest = "FALSE";
    }
    return oldest;
}

isOlderThan();
console.log(isOlderThan(12, 24));
console.log(isOlderThan(100, 4));

// 3.
// Function name: totalSteps
// Task: Add up your steps over several days, where every day you walk the same number of steps.
// Parameters: stepsPerDay (number), days (number)
// Returns: The total number of steps.
// Example: totalSteps(1000, 3) returns 3000.
// Hint: start a total at 0, then use a loop that runs days times and adds stepsPerDay to total each time.

function totalSteps(stepsPerDay, days) {
    total = stepsPerDay * days;
    return total 
};

totalSteps();
console.log(totalSteps(12300, 4));
console.log(totalSteps(15650, 23));
