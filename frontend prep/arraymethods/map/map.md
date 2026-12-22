# JavaScript Array Methods – `map()`

## 1. What is map()?

`map()` is a higher-order array method in JavaScript that creates a new array by applying a callback function to every existing element of the original array.

**In simple words:**

If we want to transform every element of an array and store the transformed values in a new array, we use the `map()` method.

### Example

```javascript
const arr = [1, 2, 3, 4, 5];

const newarr = arr.map((ele) => {
    return ele * 2;
});

console.log(newarr);
```

**Output:**

```javascript
[2, 4, 6, 8, 10]
```

Here:
- The original array contains `[1, 2, 3, 4, 5]`.
- Every element is multiplied by 2.
- A new array is returned containing the transformed values.
- The original array remains unchanged.

---

## 2. Internal Working of map()

Internally, `map()` iterates over the array and executes a callback function for every existing element.

The callback function receives three arguments:

1. **Current Element:** The current element being processed.
2. **Index:** The index of the current element.
3. **Original Array:** The array on which `map()` was called.

### Syntax

```javascript
array.map((currentValue, index, array) => {
    // Logic
});
```

### Example

```javascript
const arr = [1, 2, 3, 4, 5];

arr.map((ele, idx, arr) => {
    console.log(ele, idx, arr);
});
```

**Output:**

```text
1 0 [1, 2, 3, 4, 5]
2 1 [1, 2, 3, 4, 5]
3 2 [1, 2, 3, 4, 5]
4 3 [1, 2, 3, 4, 5]
5 4 [1, 2, 3, 4, 5]
```

### Understanding the Arguments

| Argument | Description |
|---|---|
| `ele` | Current element |
| `idx` | Index of current element |
| `arr` | Original array |

---

## 3. Important Properties of map()

### 1. Returns a New Array

`map()` always returns a new array.

It does not directly modify the original array.

```javascript
const arr = [1, 2, 3];

const result = arr.map(ele => ele * 2);

console.log(result); // [2, 4, 6]
console.log(arr);    // [1, 2, 3]
```

**Important:** If the callback itself modifies the original array or its objects, those changes are still possible.

### 2. Same Length

The resulting array has the same length as the original array.

For sparse arrays, empty slots are preserved.

```javascript
const arr = [1, 2, 3];

const result = arr.map(ele => ele * 2);

console.log(result.length); // 3
```

### 3. Callback Function

`map()` executes the callback for every existing element in the array.

```javascript
const arr = [10, 20, 30];

const result = arr.map(ele => {
    console.log(ele);
    return ele + 5;
});
```

### 4. Return Value

Whatever value the callback returns gets stored in the corresponding position of the new array.

If the callback does not explicitly return anything, the resulting value will be `undefined`.

Example:

```javascript
const arr = [1, 2, 3];

const result = arr.map(ele => {
    ele * 2;
});

console.log(result);
```

**Output:**

```javascript
[undefined, undefined, undefined]
```

**Why?**

Because when a JavaScript function does not explicitly return a value, it returns `undefined`.

Correct implementation:

```javascript
const result = arr.map(ele => {
    return ele * 2;
});
```

Output:

```javascript
[2, 4, 6]
```

---

## 4. Implement Our Own map() Method

Now let's understand how to implement our own version of the built-in `map()` method.

### Step 1: Understand the Logic

We need to perform the following operations:

1. Create an empty array to store the results.
2. Iterate over the original array using a loop.
3. Execute the callback function for every existing element.
4. Pass the current element, index and original array to the callback.
5. Store the callback's return value in the new array.
6. Return the new array.

### Step 2: Custom Implementation

```javascript
Array.prototype.myMap = function(callback) {

    const newarr = [];

    for (let i = 0; i < this.length; i++) {

        newarr[i] = callback(this[i], i, this);

    }

    return newarr;
};
```

### Step 3: Understanding `this`

In the implementation:

```javascript
Array.prototype.myMap = function(callback) {
    // this refers to the calling array
};
```

When we call:

```javascript
const arr = [1, 2, 3];

arr.myMap(callback);
```

Here:

- `this` refers to `arr`.
- `this.length` gives the length of the original array.
- `this[i]` gives the current element.
- `this` passed as the third callback argument represents the original array.

**Why use a normal function instead of an arrow function?**

A normal function gets its `this` value from how it is called.

An arrow function does not have its own `this`. It inherits `this` from its surrounding lexical scope.

Therefore, we use a normal function when implementing `myMap()`.

---
