Array.prototype.myforEach = function(callback){
    for(let i=0;i<this.length;i++){
        callback(this[i] , i , this);
    }
}

const arr = [1,2,3,4,5];

let res = arr.myforEach((ele)=>{
    console.log(ele)
})
