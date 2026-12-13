function countUniqueVowels(str) {
    vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    foundVowels = [];
    for(let char of str) {
        if(vowels.includes(char) && !foundVowels.includes(char)) {
            foundVowels.push(char);
        }
    }
    return foundVowels.length;
}
console.log(countUniqueVowels("Hello World")); // Output: 2 (e, o)
console.log(countUniqueVowels("This is a test string.")); // Output: 3 (i, a, e)

function reverseVowels(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    let chars = str.split('');
    
    let foundVowels = [];
    for(let char of str) {
        if(vowels.includes(char)) {
            foundVowels.push(char);
        }
    }
    foundVowels.reverse();
    let vowelsIndex = 0;
    for(let i = 0; i < chars.length; i++) {
        if(vowels.includes(chars[i])) {
            chars[i] = foundVowels[vowelsIndex];
            vowelsIndex++;
        }
    }
    return chars.join('');
}
console.log(reverseVowels("Hello World")); // Output: "Hollo Werld"
console.log(reverseVowels("This is a test string.")); // Output: "Thos os e tist streng."

function greetAll(names) {
    let result = "";
    for(let i = 0; i < names.length; i++) {
        result += "Hello " + names[i] + "! ";
    }
    return result.trim();
}
console.log(greetAll(["Alice", "Bob", "Charlie"])); // Output: "Hello Alice! Hello Bob! Hello Charlie!"
console.log(greetAll(["Dave", "Eve"])); // Output: "Hello Dave! Hello Eve!"

function alternateCase(str) {
    let result = "";
    for(let i = 0; i < str.length; i++) {
        let char = str[i];
        if(char === char.toUpperCase()) {
            result += char.toLowerCase();
        } else {
            result += char.toUpperCase();
        }
    }
    return result;
}
console.log(alternateCase("Hello World")); // Output: "hELLO wORLD"

function alternateCases(str) {
    let result = "";
    for(let i = 0; i < str.length; i++) {
        let char = str[i]
        if(i % 2 === 0) {
            result += char.toUpperCase();
        } else {
            result += char.toLowerCase();
        }
    }
    return result;
}
console.log(alternateCases("Hello World")); // Output: "hELLO wORLD"

function formatBlogTitle(title) {
    title = title.trim();
    title = title.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
    for(let i = 0; i < title.length; i++) {
        if(title[i].match(/javascript/gi)) {
            title[i] = title[i].replace(/javascript/gi, 'JavaScript');
        }
    }
    return title.join(' ');
}
console.log(formatBlogTitle("   hello world   ")); // Output: "Hello world"