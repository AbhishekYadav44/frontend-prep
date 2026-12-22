Array.prototype.myflat = function() {
    let res = [];

    for (let i = 0; i < this.length; i++) {

        if (Array.isArray(this[i])) {

            let flattened = this[i].myflat();

            res.push(...flattened);

        } else {

            res.push(this[i]);

        }
    }

    return res;
};

let arr = [1, [2, 3, [4, 5, 6, 7]], [45]];

console.log(arr.myflat());