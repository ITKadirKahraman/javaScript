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