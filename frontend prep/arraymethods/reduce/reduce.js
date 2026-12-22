
Array.prototype.myreduce = function(callback , init){
    let res  = init;

    for(let i=0;i<this.length;i++){
        res = callback(res,this[i] , i , this);
    }
    return res;
}

const arr = [1,2,3,4,5];


let res = arr.myreduce((acc,curr)=>{
    return acc  + curr;
},0)

console.log(res)