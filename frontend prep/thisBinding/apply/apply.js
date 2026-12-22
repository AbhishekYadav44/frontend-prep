Function.prototype.myapply = function (context, args) {

    if (typeof this !== "function") {
        throw new TypeError("myapply must be called on a function");
    }

    if (args == null) {
        args = [];
    }

    if (!Array.isArray(args)) {
        throw new TypeError("Arguments must be an array");
    }

    context = context ?? globalThis;

    const fn = Symbol("fn");

    context[fn] = this;

    const result = context[fn](...args);

    delete context[fn];

    return result;
};

function greet(city) {
    console.log(this)
    console.log(`Hello ${this.name} from ${city}`);
}

const user = {
    name: "Abhishek"
};

greet.myapply(user, ["bareilly"])

