function fibs(n) {
    let fib = [0,1];

    for(let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }

    return fib;
}

console.log(fibs(8));
console.log(fibs(4));
console.log(fibs(12));