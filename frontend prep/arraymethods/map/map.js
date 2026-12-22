

// own implementaiton


Array.prototype.mymap = function (callback) {
        if (typeof callback !== "function") {
                throw new TypeError("Callback must be a function");
        }
        let newarr = [];
        for (let i = 0; i < this.length; i++) {
                newarr[i] = callback(this[i], i, this);
        }
        return newarr;
}

const arr = [2, 4, 6];

const result = arr.mymap((value) => {
        return value * 2;
});
console.log(result); // [2, 5, 8]