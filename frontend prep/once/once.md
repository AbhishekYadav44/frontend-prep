# JavaScript: Implement `once()`

## 1. What is once()?

`once()` is a Higher-Order Function that ensures a given function executes only once, regardless of how many times it is called.

Subsequent calls return the result of the first execution.

## 2. Implementation

```js
function once(fn) {
    if (typeof fn !== "function") {
        throw new TypeError("fn is not callable!");
    }

    let flag = false;
    let result;

    return function (...args) {
        if (!flag) {
            flag = true;
            result = fn(...args);
        }

        return result;
    };
}
```

## 3. Example

```js
function greet(name) {
    console.log("Hello", name);
    return `Welcome ${name}`;
}

const onceGreet = once(greet);

console.log(onceGreet("Abhishek"));
console.log(onceGreet("Rahul"));
console.log(onceGreet("Aman"));
```

### Output

```text
Hello Abhishek
Welcome Abhishek
Welcome Abhishek
Welcome Abhishek
```

## 4. Internal Working

1. `once(fn)` accepts the original function.
2. `flag` tracks whether the function has executed.
3. `result` stores the first execution's return value.
4. A new function is returned.
5. On the first call, `fn(...args)` executes.
6. `flag` becomes `true`.
7. On subsequent calls, the original function doesn't execute.
8. The previously stored result is returned.

## 5. Important Concepts

| Concept | Purpose |
|---|---|
| Higher-Order Function | Accepts another function as an argument and returns a function |
| Closure | Remembers `flag` and `result` between calls |
| Rest Parameter | Collects arguments into an array |
| Conditional | Ensures only the first call executes |
| Return Value | Preserves the original function's result |

## 6. Real-World Use Cases

- Preventing multiple form submissions.
- Initializing an application only once.
- Running one-time setup operations.
- Preventing duplicate event execution.
- Executing payment initialization only once.

## 7. Interview Questions

**Q1. Why do we use a closure in once()?**

To remember the `flag` and `result` across multiple function calls.

**Q2. Why is `flag` declared outside the returned function?**

So its value persists between invocations.

**Q3. What happens on subsequent calls?**

The original function doesn't execute; the previously stored result is returned.

**Q4. Why do we use `...args`?**

To support functions accepting multiple arguments.

**Q5. Is once() a Higher-Order Function?**

Yes. It accepts a function as an argument and returns another function.

## 8. Time and Space Complexity

- First execution: Depends on the original function's complexity.
- Subsequent executions: O(1) overhead.
- Extra space: O(1), excluding stored result.

## Key Takeaway

`once()` = Higher-Order Function + Closure + Flag + Cached Result.

**Remember:** Execute once, return the same result every time.