function myCurry(fn) {
    
    return function curried(...args){
        if(args.length >= fn.length){
            return fn(...args)
        }else {
            return function(...next){
                return curried(...args,...next);
            }
        }
    }

}

function add(a, b, c) {
    return a + b + c;
}

const curriedAdd = myCurry(add);

console.log(curriedAdd(2)(3)(4)); // 9
console.log(curriedAdd(1)(2)(3)); // 6