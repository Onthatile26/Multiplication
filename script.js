let n = Number(prompt("Enter a number for multiplication table:"));
let output = "";

for (let i = 1; i <= 10; i++) {
    output += `${n} x ${i} = ${n * i}\n`;
}

alert(output);
