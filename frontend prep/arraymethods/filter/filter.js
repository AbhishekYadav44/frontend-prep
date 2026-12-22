
Array.prototype.myfilter = function (callback) {
    let newarr = [];
    for (let i = 0; i < this.length; i++) {
        let res = callback(this[i], i, this);
        if (res) {
            newarr.push(this[i]);
        }
    }
    return newarr;
}


const arr = [1, 2, 3, 4, 5, 6];

const res = arr.myfilter((ele) => {
    return ele % 2 == 0;
})

console.log(res);