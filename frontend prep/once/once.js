
function once(fn) {
    let flag = false;
    if (typeof fn !== 'function') {
        throw new Error('fnis not callable!')
    }
    let res;

    return function (...args) {
        if (!flag) {
            flag = true;
            res = fn(...args);
        }

        return res;
    }


}

function greet(name) {
    console.log("Hello", name);
    return `Welcome ${name}`;
}

const onceGreet = once(greet);


console.log(onceGreet("Abhishek"));
// after 
console.log(onceGreet("Rahul"));
console.log(onceGreet("Aman"));