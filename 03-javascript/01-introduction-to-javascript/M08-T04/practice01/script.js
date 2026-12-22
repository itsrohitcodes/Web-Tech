let value;

do {
    value = Number(prompt("Enter a number:"));
} while (isNaN(value));

alert("You entered: " + value);