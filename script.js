const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});
readline.question("Insert any Number:", a => {
    readline.question("Insert any second Number:", b => {
        a = Number(a);
        b = Number(b);

        if (isNaN(a) || isNaN(b)){
            console.log("Please Write number Not Alphabat")
        } else{
            console.log("a + b =", a+b);
            console.log("a - b =", a-b);
            console.log("a * b =", a*b);
            console.log("a / b =", a/b);
            console.log("a ** b =", a**b);

        }
        readline.close();
    });
});