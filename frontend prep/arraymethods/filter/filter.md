# JavaScript Array Methods – `filter()`

## 1. What is filter()?

`filter()` is a higher-order array method that creates a **new array containing only those elements that satisfy a given condition**.

It executes a callback function for every existing element of the original array.

If the callback returns:
- `true` (truthy) → Element is included.
- `false` (falsy) → Element is excluded.

### Syntax

```js
array.filter((currentValue, index, array) => {
    // condition
});
```

### Example

```js
const arr = [1, 2, 3, 4, 5, 6];

const result = arr.filter(num => num > 3);

console.log(result);
```

Output:

```js
[4, 5, 6]
```

---

## 2. Callback Parameters

The callback function receives three arguments:

1. `currentValue` – Current element.
2. `index` – Index of the current element.
3. `array` – Original array.

Example:

```js
const arr = [10, 20, 30];

const result = arr.filter((num, index, array) => {
    console.log(num, index, array);
    return num > 10;
});
```

Output:

```js
[20, 30]
```

---

## 3. Internal Working of filter()

Consider:

```js
const arr = [1, 2, 3, 4, 5];

const result = arr.filter(num => num > 2);
```

Internally, JavaScript:

1. Creates a new empty array.
2. Iterates over the original array.
3. Passes each element to the callback.
4. Checks the callback's return value.
5. If the result is truthy, includes the original element.
6. Returns the new array.

### Dry Run

| Index | Element | Condition | Action |
|---|---:|---|---|
| 0 | 1 | false | Skip |
| 1 | 2 | false | Skip |
| 2 | 3 | true | Include 3 |
| 3 | 4 | true | Include 4 |
| 4 | 5 | true | Include 5 |

Final result:

```js
[3, 4, 5]
```

---

## 4. Important Properties

### A. Returns a new array

```js
const arr = [1, 2, 3, 4];

const result = arr.filter(num => num > 2);

console.log(result); // [3, 4]
console.log(arr);    // [1, 2, 3, 4]
```

The original array is not directly modified by `filter()`.

### B. Can return an empty array

```js
const arr = [1, 2, 3];

const result = arr.filter(num => num > 10);

console.log(result);
```

Output:

```js
[]
```

### C. Result length can be different

Unlike `map()`, `filter()` does not guarantee the same array length.

```js
const arr = [1, 2, 3, 4, 5];

const result = arr.filter(num => num % 2 === 0);

console.log(result);
```

Output:

```js
[2, 4]
```

### D. Skips empty slots in sparse arrays

```js
const arr = [1, , 3, 4];

const result = arr.filter(num => true);

console.log(result);
```

Output:

```js
[1, 3, 4]
```

### E. Callback must return a condition

Incorrect:

```js
const arr = [1, 2, 3, 4];

const result = arr.filter(num => {
    num > 2;
});

console.log(result);
```

Output:

```js
[]
```

Reason: The callback does not explicitly return anything, so it returns `undefined`.

Correct:

```js
const result = arr.filter(num => {
    return num > 2;
});
```

---

## 5. Practical Examples

### Example 1: Get even numbers

```js
const arr = [1, 2, 3, 4, 5, 6];

const even = arr.filter(num => num % 2 === 0);

console.log(even);
```

Output:

```js
[2, 4, 6]
```

### Example 2: Filter users by age

```js
const users = [
    { name: "Abhishek", age: 22 },
    { name: "Rahul", age: 17 },
    { name: "Aman", age: 25 }
];

const adults = users.filter(user => user.age >= 18);

console.log(adults);
```

Output:

```js
[
    { name: "Abhishek", age: 22 },
    { name: "Aman", age: 25 }
]
```

### Example 3: Remove falsy values

```js
const arr = [0, 1, false, 2, "", 3, null];

const result = arr.filter(Boolean);

console.log(result);
```

Output:

```js
[1, 2, 3]
```

---

## 6. Difference Between map() and filter()

| Feature | map() | filter() |
|---|---|---|
| Purpose | Transform elements | Select elements |
| Return | New array | New array |
| Length | Same as original array | Same or smaller |
| Callback result | Stored in new array | Used as a condition |
| Original element | Transformed value returned by callback | Original element included |
| Use case | Data transformation | Data selection |

### Example

```js
const arr = [1, 2, 3, 4, 5];

const mapped = arr.map(num => num > 2);

const filtered = arr.filter(num => num > 2);

console.log(mapped);
console.log(filtered);
```

Output:

```js
[false, false, true, true, true]

[3, 4, 5]
```

---

# 7. Machine Coding: Implement Your Own filter()

### Basic Implementation

```js
Array.prototype.myFilter = function(callback) {

    let newarr = [];
    let x = 0;

    for (let i = 0; i < this.length; i++) {

        let res = callback(this[i], i, this);

        if (res) {
            newarr[x] = this[i];
            x++;
        }
    }

    return newarr;
};
```

### Example

```js
const arr = [1, 2, 3, 4, 5];

const result = arr.myFilter(num => num > 2);

console.log(result);
```

Output:

```js
[3, 4, 5]
```

### Understanding the Implementation

**1. `Array.prototype.myFilter`**

Adds a custom method to the array prototype.

**2. `this`**

Inside a normal function, `this` refers to the array on which the method is called.

**3. Callback execution**

```js
let res = callback(this[i], i, this);
```

Passes:
- Current element
- Current index
- Original array

**4. Condition**

```js
if (res) {
    newarr.push(this[i]);
}
```

If callback returns a truthy value, the original element is added to the result.

**5. Return**

```js
return newarr;
```

Returns the newly created array.

---

## 8. Improved Interview-Level Implementation

```js
Array.prototype.myFilter = function(callback) {

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    const newarr = [];

    for (let i = 0; i < this.length; i++) {

        if (i in this) {

            const res = callback(this[i], i, this);

            if (res) {
                newarr.push(this[i]);
            }
        }
    }

    return newarr;
};
```
