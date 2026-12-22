
Function.prototype.mycall = function (context = {}, ...args) {
    if( typeof this !== 'function'){
        throw new Error(this , 'it is not callable');
    }

    context.fn = this;
    context.fn(...args);

}

function greet(city) {
    console.log(this)
    console.log(`Hello ${this.name} from ${city}`);
}

const user = {
    name: "Abhishek"
};

greet.mycall(user, "bareilly")

