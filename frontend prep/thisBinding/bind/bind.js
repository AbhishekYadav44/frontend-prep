Function.prototype.mybind = function (context, ...args) {

    if (typeof this !== "function") {
        throw new TypeError("myapply must be called on a function");
    }

    context = context ?? globalThis;
    const fn = Symbol('fn')
    context[fn] = this;
    let bindfunc = function(...newargs){
        return context[fn](...args , ...newargs);
    }
    return  bindfunc;
   
};

function greet(city) {
    console.log(this)
    console.log(`Hello ${this.name} from ${city}`);
}

const user = {
    name: "Abhishek"
};

const bindfunc = greet.mybind(user)
console.log(bindfunc("budaun"))

