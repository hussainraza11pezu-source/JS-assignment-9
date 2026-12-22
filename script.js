// task 1
function add(a, b) {
    return a + b;
}
console.log(add(3, 5));

// task 2
function checkEvenOdd(num) {
    if (num % 2 == 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log(checkEvenOdd(7));

// task 3
function toFahrenheit(c) {
    return c * 1.8 + 32;
}
console.log(toFahrenheit(0));

// task 4
function fullName(first, last) {
    return first + " " + last;
}
console.log(fullName("Ali", "Khan"));

// task 5
function square(num) {
    return num * num;
}
console.log(square(4));

// task 6
function countVowels(str) {
    let count = 0;
    str = str.toLowerCase();
    for (let i = 0; i < str.length; i++) {
        if (str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u") {
            count++;
        }
    }
    return count;
}
console.log(countVowels("Hello"));

// task 7
function maxThree(a, b, c) {
    if (a > b && a > c) {
        return a;
    } else if (b > c) {
        return b;
    } else {
        return c;
    }
}
console.log(maxThree(3, 9, 5));

// task 8
function reverseStr(str) {
    let rev = "";
    for (let i = str.length - 1; i >= 0; i--) {
        rev = rev + str[i];
    }
    return rev;
}
console.log(reverseStr("abc"));

// task 9
function isPalindrome(word) {
    word = word.toLowerCase();
    let rev = "";
    for (let i = word.length - 1; i >= 0; i--) {
        rev = rev + word[i];
    }
    return word == rev;
}
console.log(isPalindrome("Madam"));

// task 10
function factorial(num) {
    let result = 1;
    for (let i = 1; i <= num; i++) {
        result = result * i;
    }
    return result;
}
console.log(factorial(5));

// task 11
function largestInArray(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(largestInArray([2, 8, 5, 10, 3]));

// task 12
function evenNumbers(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) {
            result.push(arr[i]);
        }
    }
    return result;
}
console.log(evenNumbers([1, 2, 3, 4]));

// task 13 sum array
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }
    return sum;
}
console.log(sumArray([1, 2, 3]));

// task 13 discount wala
function discountPrice(price, discount) {
    let discountAmount = price * discount / 100;
    return price - discountAmount;
}
console.log(discountPrice(100, 20));

// task 14 otp
function generateOTP() {
    return Math.floor(Math.random() * 9000) + 1000;
}
console.log(generateOTP());

// task 15 count words
function countWords(sentence) {
    sentence = sentence.trim();
    let words = sentence.split(" ");
    return words.length;
}
console.log(countWords(" Hello world "));

// task 16 grade
function getGrade(marks) {
    if (marks >= 90) {
        return "A";
    } else if (marks >= 75) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}
console.log(getGrade(85));

// task 17 voting
function canVote(age) {
    if (age >= 18) {
        return "Eligible";
    } else {
        return "Not Eligible";
    }
}
console.log(canVote(17));