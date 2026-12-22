# Custom call() Implementation

## 1. What is call()?

`call()` is a method available on functions that allows us to invoke a function with a specified `this` value and pass arguments individually.

### Example

```javascript
function greet(city) {
    console.log(`Hello ${this.name} from ${city}`);
}

const user = {
    name: "Abhishek"
};

greet.call(user, "Bareilly");

// Output:
// Hello Abhishek from Bareilly
```

## 2. Internal Working

Our objective is to execute a function with a specific `this` value.

Normally, `this` depends on how a function is invoked.

When we call:

```javascript
greet.call(user, "Bareilly");
```

We want `this` inside `greet()` to refer to `user`.

### The Core Trick

```javascript
context.fn = this;
context.fn(...args);
```

**How does it work?**

1. Inside `mycall()`, `this` refers to the original function (`greet`).
2. `context` refers to the object passed as an argument (`user`).
3. We temporarily store the original function inside the context object.
4. We invoke the function through the context object.
5. JavaScript automatically sets `this` inside the invoked function to the context object.

### Visualisation

Before:

```javascript
const user = {
    name: "Abhishek"
};
```

After:

```javascript
user.fn = greet;
```

Now:

```javascript
user.fn("Bareilly");
```

Because `fn` is invoked as a method of `user`:

```javascript
this === user; // true
```

## 3. Custom Implementation

```javascript
Function.prototype.mycall = function (context = {}, ...args) {

    if (typeof this !== "function") {
        throw new TypeError("mycall must be called on a function");
    }

    const fn = Symbol("fn");

    context[fn] = this;

    const result = context[fn](...args);

    delete context[fn];

    return result;
};
```

*Note: This is a simplified implementation for ordinary object contexts. It does not completely reproduce native call() behaviour for every edge case.*

## 4. Explanation of Each Part

### A. Function.prototype

```javascript
Function.prototype.mycall = function(context, ...args)
```

We add our custom method to `Function.prototype` so that functions can access it through the prototype chain.

### B. Context Parameter

```javascript
context = {}
```

Represents the object that we want `this` to refer to inside the original function.

### C. Rest Parameter

```javascript
...args
```

Collects all remaining arguments into an array.

Example:

```javascript
greet.mycall(user, "Bareilly", "India");
```

Internally:

```javascript
args = ["Bareilly", "India"];
```

### D. Type Checking

```javascript
if (typeof this !== "function") {
    throw new TypeError("mycall must be called on a function");
}
```

Checks whether the calling value is a function.

### E. Symbol

```javascript
const fn = Symbol("fn");
```

Creates a unique property key to avoid accidentally overwriting an existing property of the context object.

### F. Assigning the Function

```javascript
context[fn] = this;
```

Temporarily stores the original function inside the context object.

### G. Invoking the Function

```javascript
const result = context[fn](...args);
```

Invokes the function as a method of the context object.

JavaScript automatically sets `this` inside the original function to the context object.

### H. Cleanup

```javascript
delete context[fn];
```

Removes the temporary property after execution.

### I. Return Value

```javascript
return result;
```

Returns the original function's result.

Without this, our custom method would return `undefined`.

## 5. Difference Between call(), apply() and bind()

| Feature | call() | apply() | bind() |
|---|---|---|---|
| Execution | Immediately | Immediately | Later |
| Arguments | Individually | Array | Individually |
| Returns | Function result | Function result | New function |
| Changes `this` | Yes | Yes | Yes |

Example:

```javascript
function greet(city, country) {
    console.log(`${this.name} from ${city}, ${country}`);
}

const user = { name: "Abhishek" };

// call
greet.call(user, "Bareilly", "India");

// apply
greet.apply(user, ["Bareilly", "India"]);

// bind
const newGreet = greet.bind(user, "Bareilly", "India");
newGreet();
```

## 6. Important Interview Questions

**Q1. Why do we use Function.prototype?**

To make our custom method accessible to functions through prototype inheritance.

**Q2. What does `this` refer to inside mycall()?**

It refers to the original function on which `mycall()` is invoked.

**Q3. What does context represent?**

The object that we want to become `this` inside the original function.

**Q4. Why do we assign `context.fn = this`?**

To temporarily attach the original function to the context object.

**Q5. Why does `context.fn()` change the value of this?**

Because JavaScript determines `this` based on how a function is invoked. When invoked as an object method, `this` refers to that object.

**Q6. Why use Symbol instead of a normal property?**

To avoid property-name collisions with existing properties of the context object.

**Q7. Why delete the temporary property?**

To avoid leaving unwanted modifications on the original object.

**Q8. Why return the result?**

To preserve the return value of the original function.

**Q9. Difference between call() and apply()?**

Both invoke a function immediately with a specified `this` value. The difference is how arguments are passed.

**Q10. Does call() permanently change the original function's this?**

No. It controls `this` for that particular invocation. It does not permanently change the function's `this` binding.

## 7. Important Edge Cases

1. Context is `null` or `undefined`.
2. Context is a primitive value such as a number or string.
3. Context already contains a property with the same name.
4. Original function returns a value.
5. Original function throws an error.
6. Original function is in strict mode.
7. Context object is frozen or non-extensible.

Remember: Native `call()` handles these cases according to JavaScript's specification. Our simplified implementation does not cover all of them.

## 8. Key Interview Explanation

"We implement custom call() by temporarily attaching the calling function to the provided context object. We then invoke that function through the context object. Since JavaScript determines the value of `this` based on the invocation pattern, `this` inside the original function automatically refers to the context object. Finally, we remove the temporary property and return the function's result."

## 9. One-Line Revision

**call() = Set this + Pass arguments individually + Execute immediately.**