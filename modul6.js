// Section 1: Basic JavaScript Exercises
console.log(true && false); // Output: false
console.log(true || false); // Output: true
console.log(false && true); // Output: false
console.log(true && (false || true)); // Output: true
console.log((true && false) || true); // Output: true
console.log(!(true && false)); // Output: true
console.log(!(false || true)); // Output: false
console.log(!(true && (false || true))); // Output: false
console.log((true && !(false || true)) || (false && (true || false))); // Output: false
console.log((true || !(false && true)) && (!(true || false) || (false && true))); // Output: true

console.log(5 <= 10); // Output: true
console.log(15 == 15); // Output: true
console.log(20 > 10); // Output: true
console.log((7 <= 7) == (5 < 10)); // Output: true
console.log((10 > 5) == (3 < 2)); // Output: false
console.log((12 >= 8) && (8 < 9)); // Output: true
console.log((3 == 3) || (10 > 20)); // Output: true
console.log((6 != 6) || (15 <= 20)); // Output: true
console.log((7 < 5) == !(10 >= 10)); // Output: false
console.log((4 >= 4) && (8 < 15) && (3 == 3)); // Output: true

// Aufgabe 1:
if (5 <= 10) {
    console.log("a");
}
// Aufgabe 2:
if (15 == 15) {
    console.log("b");
}
// Aufgabe 3:
if (20 > 10) {
    console.log("c");
}
// Aufgabe 4:
if (7 <= 7) {
    console.log("a");
} else {
    console.log("b");
}
// Aufgabe 5:
if (10 > 5) {
    console.log("a");
} else if (3 < 2) {
    console.log("b");
} else {
    console.log("c");
}
// Aufgabe 6:
if (12 >= 8 && 8 < 9) {
    console.log("a");
} else {
    console.log("b");
}
// Aufgabe 7:
if (3 == 3) {
    console.log("a");
} else if (10 > 20) {
    console.log("b");
} else {
    console.log("c");
}
// Aufgabe 8:
if (6 != 6) {
    console.log("a");
} else if (15 <= 20) {
    console.log("b");
} else {
    console.log("c");
}
// Aufgabe 9:
if (7 < 5) {
    console.log("a");
} else if (!(10 >= 10)) {
    console.log("b");
} else {
    console.log("c");
}
// Aufgabe 10:
if (4 >= 4 && 8 < 15 && 3 == 3) {
    console.log("a");
} else {
    console.log("b");
}

// Section 1: Objekte
function createPerson(firstName, lastName, age) {
    return {
        firstName: firstName,
        lastName: lastName,
        age: age,
        fullName: function() {
            return `${this.firstName} ${this.lastName}`;
        }
    }
}
const per = createPerson("Kadir", "Kahraman", 33);
const pers = createPerson("Frau", "Kahraman", 25);
console.log(per.fullName()); // Output: Kadir Kahraman
console.log(pers.fullName()); // Output: Frau Kahraman

function createCar(make, model, year) {
    return {
        make: make,
        model: model,
        year: year,
        getCarInfo: function() {
            return `Auto: ${this.make} ${this.model}, Baujahr: ${this.year}`;
        }
    }
}
const car1 = createCar("Toyota", "Camry", 2020);
console.log(car1.getCarInfo()); // Output: Auto: Toyota Camry, Baujahr: 2020

let people = {
    firstName: "Kadir",
    lastName: "Kahraman",
    age: 33,
    bornYear: 1993,
    gender: "Men",
    fatih: "Islam",
    dagree: "Computer Science",
    natonality: "German",
    city: "Münster",
    fullPerson: function() {
        return `${this.firstName} ${this.lastName} is a ${this.age} years old ${this.gender} born in ${this.bornYear}, follows the faith of ${this.fatih}, has a degree in ${this.dagree}, is of ${this.natonality} nationality, and lives in ${this.city}.`;
    }
}
console.log(people.fullPerson()); // Output: Kadir Kahraman is a 33 years old Men born in 1993, follows the faith of Islam, has a degree in Computer Science, is of German nationality, and lives in Münster.

let personAttributes = {
    bornYear: 1993,
    string: function (firstName, lastName, gender, fatih, dagree, natonality, city) {
        let fullName = firstName + " " + lastName;
        let personAttributs = "is a" + " " + gender + " " + "a fatih is" + " " + fatih + " " + "a dagree is" + " " + dagree + " " + "and nationality" + " " + natonality + " " + "and live in" + " " + city;
        return fullName + " " + personAttributs;
    }
}
console.log(personAttributes.string("Melek", "Cosgun", "Women", "Islam", "Government Employee", "German", "Munich")); // Output: Kadir Kahraman is a Men a fatih is Islam a dagree is Computer Science and nationality German and live in Münster

// Section 1: Übungen zu Funktionen
function fullName(firstName, lastName) {
    return `Full Name: ${firstName} ${lastName}`;
}
console.log(fullName("Kadir", "Kahraman")); // Output: Full Name: Kadir Kahraman

function capitalizeLetters(str) {
    return `Großgeschrieben: ${str.toUpperCase()}`;
}
console.log(capitalizeLetters("hello world")); // Output: Großgeschrieben: HELLO WORLD

function countCharacters(str) {
    return `Die Länge des Strings: ${str.length}`;
}
console.log(countCharacters("Hello")); // Output: Die Länge des Strings: 5

function formatToCurrency(amount) {
    return `Betrag: ${amount.toFixed(2).replace(".", ",")} €`;
}
console.log(formatToCurrency(123.456)); // Output: Betrag: 123,46 €

function stringWeaver(str1, str2) {
    const vowles = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];
    const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    let result = "";
    let clearStrOne = "";
    for (let index = 0; index < str1.length; index++) {
        if(!numbers.includes(str1[index])){
            clearStrOne += str1[index];
        }
    }
    let clearStrTwo = "";
    for (let index = 0; index < str2.length; index++) {
        if(!numbers.includes(str2[index])) {
            clearStrTwo += str2[index];
        }
    }
    result = clearStrOne + clearStrTwo;
    let endresult = "";
    for(let index = 0; index < result.length; index++) {
        let char = result[index];
        if(vowles.includes(char)) {
            char = char.toUpperCase();
        }
        endresult += char;
    }

    return endresult;
}
console.log(stringWeaver("hello", "kahraman")); // Output: hEllOkAhrAmAn

function getColumn(matrix, numberOfRows, colIndex) {
    let result = [];
    for (let index = 0; index < numberOfRows; index++) {
        result.push(matrix[index][colIndex])
    }
    return result;
}
console.log(getColumn([[0,1,2], [3,4,5], [6,7,8]], 3, 2)) // Output: [2,5,8]
console.log(getColumn([[9,8,9], [2,5,7], [5,7,5]], 3, 1)); // Output: [8,5,7]

// Section 4: Arrays und Schleifen
function containsElement(array, element) {
    for(let i = 0; i < array.length; i++) {
        if(array.includes(element)) {
            return true;
        } else {
            return false;
        }
    }
}
console.log(containsElement(['Anna', 'Ben', 'Clara'], 'Ben')); // true
console.log(containsElement(['Anna', 'Ben', 'Clara'], 'Daniel')); // false

function findElementIndex(array, element) {
    return array.indexOf(element);
}
console.log(findElementIndex([10, 20, 30, 40], 30)); // 2
console.log(findElementIndex([10, 20, 30, 40], 50)); // -1

function removeFirstElement(array) {
    let arr = array.shift();
    return array;
}
console.log(removeFirstElement([10, 20, 30, 40])); // [20, 30, 40]
console.log(removeFirstElement(['a', 'b', 'c', 'd'])); // ['b', 'c', 'd']

function addElementToStart(array, element) {
    array.unshift(element);
    return array;
}
console.log(addElementToStart([2, 3, 4], 1)); // [1, 2, 3, 4]
console.log(addElementToStart(['b', 'c', 'd'], 'a')); // ['a', 'b', 'c', 'd']

function getSubArray(array, start, end) {
    return array.slice(start, end);
}
console.log(getSubArray([1, 2, 3, 4, 5], 1, 4)); // [2, 3, 4]
console.log(getSubArray(['a', 'b', 'c', 'd', 'e'], 0, 3)); // ['a', 'b', 'c']

function joinArr(array, separator) {
    return `Mit dem Seperaor wird es so geschrieben: ${array.join(separator)}`;
}
console.log(joinArr(['apple', 'banana', 'cherry'], ', ')); // "apple, banana, cherry"
console.log(joinArr([1, 2, 3, 4], ' - ')); // "1 - 2 - 3 - 4"

function sumArray(array) {
    let sum = 0;
    for(let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return `Die Endsumme ist: ${sum}`;
}
console.log(sumArray([3, 7, 1, 4])); // Erwartete Ausgabe: 15 (3 + 7 + 1 + 4)
console.log(sumArray([1, 2, 3, 4, 5])); // Erwartete Ausgabe: 15 (1 + 2 + 3 + 4 + 5)

function printNumbers(number) {
    let arr = [];
    for(let i = 1; i <= number; i++) {
        console.log(i);
    }
}
printNumbers(5); // Erwartete Ausgabe: 1, 2, 3, 4, 5
printNumbers(3); // Erwartete Ausgabe: 1, 2, 3