function fibs(n) {
    let fib = [0,1];

    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    for(let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }

    return fib;
}

function fibsRec(n) {
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const fib = fibsRec(n - 1);
    const next = fib[fib.length - 1] + fib[fib.length - 2];

    return [...fib, next];
}

module.exports = fibs;
module.exports = fibsRec;