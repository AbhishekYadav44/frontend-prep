# JavaScript Array.forEach()

## 1. What is forEach()?

`forEach()` is a higher-order array method that executes a callback function once for every existing element in an array.

It is mainly used for iteration and performing side effects.

### Syntax

```js
array.forEach((element, index, array) => {
    // Logic
});
```

## 2. Example

```js
const arr = [1, 2, 3, 4];

arr.forEach((num) => {
    console.log(num);
});
```

Output:
```js
1
2
3
4
```

## 3. Callback Parameters

- `element` – Current element.
- `index` – Current index.
- `array` – Original array.

## 4. Important Properties

1. Executes callback for every existing element.
2. Returns `undefined`.
3. Does not create a new array.
4. Ignores the callback's return value.
5. Can modify the original array if explicitly changed inside callback.
6. Skips empty slots in sparse arrays.
7. Cannot use `break` or `continue` directly inside its callback.
8. Does not wait for asynchronous callbacks.

## 5. Example: Callback Return Is Ignored

```js
const arr = [1, 2, 3];

const result = arr.forEach(num => {
    return num * 2;
});

console.log(result);
```

Output:
```js
undefined
```

## 6. Difference Between Array Methods

| Method | Purpose | Return |
|---|---|---|
| map() | Transform elements | New array |
| filter() | Select elements | New array |
| reduce() | Accumulate elements | Single value |
| forEach() | Execute function for each element | undefined |

## 7. Machine Coding: Custom forEach()

```js
Array.prototype.myForEach = function(callback) {

    for (let i = 0; i < this.length; i++) {

        if (i in this) {
            callback(this[i], i, this);
        }
    }

    return undefined;
};
```

### Example

```js
const arr = [1, 2, 3];

arr.myForEach((num, index) => {
    console.log(num, index);
});
```

Output:
```js
1 0
2 1
3 2
```

## 8. Common Interview Questions

**Q1. What does forEach() return?**

`undefined`.

**Q2. Does forEach() create a new array?**

No.

**Q3. Does it use the callback's return value?**

No, it ignores it.

**Q4. Can we break a forEach loop?**

No, not directly. Use `for...of` when early termination is required.

**Q5. Can forEach() handle async callbacks?**

It can execute async callbacks, but it does not wait for their promises to resolve.

## Quick Revision

- `forEach()` = Iteration.
- Callback executes for every existing element.
- Returns `undefined`.
- Does not create a new array.
- Callback return value is ignored.
- Cannot directly break the loop.