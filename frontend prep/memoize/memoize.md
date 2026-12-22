# JavaScript: Implement Memoization (`memoize`)

## 1. What is Memoization?

Memoization is an optimization technique that stores the results of previous function calls.

If the same input is provided again, the function returns the cached result instead of recalculating it.

**Example:** If `square(5)` has already been calculated, the next call with `5` returns the stored result.

## 2. Implementation

```js
function myMemoize(fn) {
    if (typeof fn !== 'function') {
        throw new TypeError('fn is not callable');
    }

    let map = new Map();

    return function (...args) {
        let key = JSON.stringify(args);

        if (map.has(key)) {
            return map.get(key);
        }

        let res = fn(...args);

        map.set(key, res);

        return res;
    };
}
```

## 3. Example

```js
function square(n) {
    console.log("Calculating...");
    return n * n;
}

const memoizedSquare = myMemoize(square);

console.log(memoizedSquare(5));
console.log(memoizedSquare(5));
console.log(memoizedSquare(6));
console.log(memoizedSquare(6));
```

### Output

```text
Calculating...
25
25
Calculating...
36
36
```

Notice:
- `square(5)` calculates only once.
- Second call returns cached result.
- `square(6)` calculates separately.
- Second call with `6` returns cached result.

## 4. Internal Working

1. `myMemoize(fn)` accepts the original function.
2. A `Map` is created to store cached results.
3. A new function is returned.
4. `...args` collects all arguments.
5. `JSON.stringify(args)` generates a cache key.
6. `map.has(key)` checks whether the result already exists.
7. If the key exists, return `map.get(key)`.
8. Otherwise, execute the original function.
9. Store the result using `map.set(key, res)`.
10. Return the calculated result.

## 5. Why Map?

`Map` stores key-value pairs.

Example:

```js
const map = new Map();

map.set("[5]", 25);

console.log(map.has("[5]")); // true
console.log(map.get("[5]")); // 25
```

Useful methods:

| Method | Purpose |
|---|---|
| `set(key, value)` | Store data |
| `get(key)` | Retrieve data |
| `has(key)` | Check key existence |
| `delete(key)` | Delete an entry |
| `clear()` | Clear the cache |

## 6. Important JavaScript Concepts

| Concept | Purpose |
|---|---|
| Closure | Preserves the cache between function calls |
| Higher-Order Function | Accepts and returns a function |
| Rest Parameters | Collects multiple arguments |
| Map | Stores cached results |
| JSON.stringify() | Generates a simple cache key |

## 7. Real-World Use Cases

- Avoiding repeated expensive calculations.
- Optimizing recursive algorithms.
- Caching API responses.
- Optimizing search and filtering operations.
- Improving performance in computationally expensive functions.

## 8. Interview Questions

**Q1. What is memoization?**

An optimization technique that stores previous function results and reuses them for repeated inputs.

**Q2. Why do we use closure?**

To preserve the cache between multiple calls to the returned function.

**Q3. Why do we use Map?**

To store and retrieve cached results efficiently.

**Q4. Why use `map.has(key)` instead of `map.get(key)`?**

Because a function can return falsy values like `0`, `false`, `null`, or `undefined`. `has()` checks whether the key exists independently of its stored value.

**Q5. What is the difference between Memoization and Debouncing?**

- Memoization caches previous results.
- Debouncing delays execution until calls stop for a specified duration.

**Q6. Is JSON.stringify() a perfect cache-key solution?**

No. It has limitations with circular references, functions, symbols, special objects, and certain data types. Production implementations need a more robust key-generation strategy.

## 9. Complexity

For a simple function with one argument:

- Cache lookup: O(1) average with Map.
- Cache insertion: O(1) average with Map.
- Actual calculation: Depends on the original function.
- Space: O(n), where n is the number of cached entries, excluding stored values' internal sizes.

## Key Takeaway

**Memoization = Closure + Cache + Reuse of Previous Results.**

Remember: Same input → Cached result → No repeated calculation.