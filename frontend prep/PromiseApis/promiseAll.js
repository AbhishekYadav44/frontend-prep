const p1 = Promise.reject(10);
const p2 = Promise.resolve(20);
const p3 = Promise.resolve(30);


Promise.Myall = function (promises) {
    return new Promise((resolve, reject) => {
        let result = [];
        let pending = promises.length;

        if (pending === 0) {
            resolve([]);
            return;
        }

        promises.forEach((promise, idx) => {
            Promise.resolve(promise)
                .then((res) => {
                    result[idx] = res;
                    pending--;

                    if (pending === 0) {
                        resolve(result);
                    }
                })
                .catch((err) => {
                    reject(err);
                });
        });
    });
};


Promise.Myall([p1, p2, p3])
    .then((result) => {
        console.log(result);
    }).catch((e) => {
        console.log(e)
    })