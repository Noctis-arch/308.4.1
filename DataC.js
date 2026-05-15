console.log("Parts 1 & 2") ;


// Part 1 + Part 2 Refactored CSV Parser

let csv =
"ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";

// Store all rows here (2D array)
let table = [];

// Store current row data
let row = [];

// Store characters for current cell
let cell = "";

// Determine number of columns dynamically
let columns = csv.split("\n")[0].split(",").length;

for (let i = 0; i < csv.length; i++) {

    let char = csv[i];

    // If comma, move to next cell
    if (char === ",") {
        row.push(cell);
        cell = "";
    }

    // If newline, finish current row
    else if (char === "\n") {

        row.push(cell);

        table.push(row);

        row = [];
        cell = "";
    }

    // Otherwise keep building current cell
    else {
        cell += char;
    }
}

// Add final cell and final row
row.push(cell);
table.push(row);

// Output results
console.log("Number of Columns:", columns);
console.log(table);

console.log("Part3");


// Part 3: Transforming Data

{
// Result from Part 2
let table = [
    ["ID", "Name", "Occupation", "Age"],
    ["42", "Bruce", "Knight", "41"],
    ["57", "Bob", "Fry Cook", "19"],
    ["63", "Blaine", "Quiz Master", "58"],
    ["98", "Bill", "Doctor’s Assistant", "26"]
];

// Store transformed objects
let objects = [];

// Header row
let headers = table[0];

// Start at row 1 to skip headers
for (let i = 1; i < table.length; i++) {

    let row = table[i];

    let person = {};

    // Loop through each column
    for (let j = 0; j < headers.length; j++) {

        let key = headers[j].toLowerCase();

        person[key] = row[j];
    }

    objects.push(person);
}

console.log(objects);
}

console.log("Part4");

{
    // Result from Part 3

    let objects = [
        { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
        { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
        { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
        { id: "98", name: "Bill", occupation: "Doctor’s Assistant", age: "26" }
    ];

    // 1. Remove last element
    objects.pop();

    // 2. Insert Barry at index 1
    objects.splice(1, 0, {
        id: "48",
        name: "Barry",
        occupation: "Runner",
        age: "25"
    });

    // 3. Add Bilbo to the end
    objects.push({
        id: "7",
        name: "Bilbo",
        occupation: "None",
        age: "111"
    });

    console.log(objects);

    // Calculate average age

    let totalAge = 0;

    for (let i = 0; i < objects.length; i++) {
        totalAge += Number(objects[i].age);
    }

    let averageAge = totalAge / objects.length;

    console.log("Average Age:", averageAge);
}

console.log("Part5");

// Part 5: Full Circle
{

    let objects = [
        { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
        { id: "48", name: "Barry", occupation: "Runner", age: "25" },
        { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
        { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
        { id: "7", name: "Bilbo", occupation: "None", age: "111" }
    ];

    // Create CSV header row
    let csv = "id,name,occupation,age\n";

    // Loop through objects
    for (let i = 0; i < objects.length; i++) {

        let person = objects[i];

        csv +=
            person.id + "," +
            person.name + "," +
            person.occupation + "," +
            person.age;

        // Avoid extra newline at end
        if (i < objects.length - 1) {
            csv += "\n";
        }
    }

    console.log(csv);
}