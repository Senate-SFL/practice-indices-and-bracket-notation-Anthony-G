/*
Make sure to write the code for each task using only bracket notation.
Task 1: Create a multi-dimensional array with nine books and/or movies of your
choice.
Task 2: Access and log all the elements in the array using bracket notation with
numbers.
Task 3: Access and log all the elements in the array using bracket notation with
variables as indices. Use the variables row and item.
Task 4: Write a loop that prints all the items on the second shelf.
*/

let entertainmentArray = [
    ["Deadpool", "Titanic", "Gone Girl"],
    ["Dune", "Dark Tower", "Thinking, Fast and Slow"],
    ["Toy Story", "K-Pop Demon Hunters", "Wall-E"]
];

console.log(`First row: ${entertainmentArray[0][0]}, ${entertainmentArray[0][1]}, ${entertainmentArray[0][2]}
Second row: ${entertainmentArray[1][0]}, ${entertainmentArray[1][1]}, '${entertainmentArray[1][2]}'
Third row: ${entertainmentArray[2][0]}, ${entertainmentArray[2][1]}, ${entertainmentArray[2][2]}
`);

for (let row = 0; row < entertainmentArray.length; row++) {
    for (let item = 0; item < entertainmentArray[row].length; item++) {
        console.log(entertainmentArray[row][item]);
    }
}

console.log("");

// Not sure if this is what was meant by second shelf
// Looping to only include the second row of items
for (let i = 0; i < entertainmentArray.length; i++) {
    for (let j = 0; j < entertainmentArray[i].length; j++) {
        if (i === 1) {
            console.log(entertainmentArray[i][j]);
        }
    }
}

console.log("");

// Not sure if this is what was meant by second shelf
// Looping to only include the second item in each row
for (let i = 0; i < entertainmentArray.length; i++) {
    for (let j = 0; j < entertainmentArray[i].length; j++) {
        if (j === 1) {
            console.log(entertainmentArray[i][j]);
        }
    }
}