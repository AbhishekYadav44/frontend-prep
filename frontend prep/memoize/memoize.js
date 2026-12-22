
function myMemoize(fn) {
    if (typeof fn !== 'function') {
        throw new Error('fn is not callable')
    }
    let map = new Map();
    let res;
    return function (...args) {
        let key = JSON.stringify(args)
        if (map.has(key)) {
            return map.get(key)
        } else {
             res = fn(...args);
            map.set(key, res)
        }
        return res;
    }

}

function square(n) {
    console.log("Calculating...");
    return n * n;
}

let memoizedSquare  = myMemoize(square)

console.log(memoizedSquare(5))
console.log(memoizedSquare(5))
console.log(memoizedSquare(4))
