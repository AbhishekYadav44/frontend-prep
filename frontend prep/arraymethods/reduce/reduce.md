# JavaScript Array Methods – `reduce()`

## 1. What is reduce()?

`reduce()` is a higher-order array method that executes a callback function on each element and reduces the entire array into a single value.

The final value can be:
- Number
- String
- Object
- Array
- Any other data type

### Syntax

```js
array.reduce((accumulator, currentValue, index, array) => {
    // Logic
    return accumulator;
}, initialValue);
```

---

## 2. Understanding Callback Parameters

The callback function receives four arguments:

1. **Accumulator (`acc`)** – Stores the accumulated result.
2. **CurrentValue (`curr`)** – Current element being processed.
3. **Index (`index`)** – Index of the current element.
4. **Array (`array`)** – Original array.

### Example

```js
const arr = [1, 2, 3, 4, 5];

const result = arr.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(result);
```

Output:

```js
15
```

---

## 3. Internal Working of reduce()

Consider:

```js
const arr = [1, 2, 3, 4];

const result = arr.reduce((acc, curr) => {
    return acc + curr;
}, 0);
```

### Dry Run

| Iteration | Accumulator | Current Value | Return Value |
|---|---:|---:|---:|
| 1 | 0 | 1 | 1 |
| 2 | 1 | 2 | 3 |
| 3 | 3 | 3 | 6 |
| 4 | 6 | 4 | 10 |

Final output:

```js
10
```

**Important:** The value returned by the callback becomes the accumulator for the next iteration.

---

## 4. What is Initial Value?

The second argument of `reduce()` is called the initial value.

```js
const arr = [1, 2, 3];

const result = arr.reduce((acc, curr) => {
    return acc + curr;
}, 10);

console.log(result);
```

Output:

```js
16
```

Dry run:

| Iteration | Accumulator | Current | Return |
|---|---:|---:|---:|
| 1 | 10 | 1 | 11 |
| 2 | 11 | 2 | 13 |
| 3 | 13 | 3 | 16 |

### What happens without an initial value?

```js
const arr = [1, 2, 3, 4];

const result = arr.reduce((acc, curr) => {
    return acc + curr;
});

console.log(result);
```

Output:

```js
10
```

When no initial value is provided:

- The first present array element becomes the accumulator.
- The callback starts from the next present element.

**Important interview points:**

- Empty array without initial value throws a `TypeError`.
- Empty array with an initial value returns that initial value.
- A single-element array without an initial value returns that element without invoking the callback.

---

## 5. Practical Examples

### Example 1: Find Sum

```js
const arr = [10, 20, 30, 40];

const sum = arr.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(sum);
```

Output: `100`

### Example 2: Find Maximum Number

```js
const arr = [10, 50, 20, 80, 30];

const max = arr.reduce((acc, curr) => {
    return curr > acc ? curr : acc;
}, arr[0]);

console.log(max);
```

Output: `80`

### Example 3: Find Frequency of Elements

```js
const arr = ["a", "b", "a", "c", "b", "a"];

const result = arr.reduce((acc, curr) => {
    acc[curr] = (acc[curr] || 0) + 1;
    return acc;
}, {});

console.log(result);
```

Output:

```js
{
    a: 3,
    b: 2,
    c: 1
}
```

### Example 4: Convert Array into Object

```js
const users = [
    { id: 1, name: "Abhishek" },
    { id: 2, name: "Rahul" }
];

const result = users.reduce((acc, user) => {
    acc[user.id] = user.name;
    return acc;
}, {});

console.log(result);
```

Output:

```js
{
    1: "Abhishek",
    2: "Rahul"
}
```

### Example 5: Double Every Element Using reduce()

```js
const arr = [1, 2, 3, 4];

const result = arr.reduce((acc, curr) => {
    acc.push(curr * 2);
    return acc;
}, []);

console.log(result);
```

Output:

```js
[2, 4, 6, 8]
```

---

## 6. Important Properties of reduce()

1. `reduce()` returns a single accumulated value.
2. It can return any data type.
3. It does not directly modify the original array.
4. Callback receives four arguments.
5. Initial value is optional.
6. Without initial value, the first present element becomes the accumulator.
7. It skips empty slots in sparse arrays.
8. An empty array without an initial value throws a `TypeError`.

---

# 7. Machine Coding: Implement Your Own reduce()

### Basic Implementation

```js
Array.prototype.myReduce = function(callback, init) {

    let res = init;

    for (let i = 0; i < this.length; i++) {

        res = callback(res, this[i], i, this);

    }

    return res;
};
```

### Example

```js
const arr = [1, 2, 3, 4, 5];

const result = arr.myReduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(result);
```

Output:

```js
15
```

### Understanding the Implementation

**1. `Array.prototype.myReduce`**

Adds a custom method to the array prototype.

**2. `this`**

Inside a normal function, `this` refers to the array on which the method is called.

**3. Accumulator**

```js
let res = init;
```

Stores the accumulated result.

**4. Callback execution**

```js
res = callback(res, this[i], i, this);
```

Passes accumulator, current value, index, and original array.

**5. Update accumulator**

The callback's return value becomes the new accumulator.

**6. Return**

```js
return res;
```

Returns the final accumulated value.

### Important Correction

Incorrect:

```js
res += callback(res, this[i], i, this);
```

Correct:

```js
res = callback(res, this[i], i, this);
```

Reason: The callback already returns the updated accumulated result. Adding it again would produce an incorrect result.

---

## 8. Improved Interview-Level Implementation

This version handles:
- Callback validation.
- Optional initial value.
- Empty array without initial value.
- Sparse arrays.

```js
Array.prototype.myReduce = function(callback, initialValue) {

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    const arr = this;
    let i = 0;
    let accumulator;

    if (arguments.length >= 2) {
        accumulator = initialValue;
    } else {

        while (i < arr.length && !(i in arr)) {
            i++;
        }

        if (i >= arr.length) {
            throw new TypeError(
                "Reduce of empty array with no initial value"
            );
        }

        accumulator = arr[i];
        i++;
    }

    for (; i < arr.length; i++) {

        if (i in arr) {
            accumulator = callback(
                accumulator,
                arr[i],
                i,
                arr
            );
        }
    }

    return accumulator;
};
```

