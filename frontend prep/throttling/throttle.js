
const btn = document.querySelector(".increament_btn")
const btnprss = document.querySelector(".btn_pressed")
const triggered = document.querySelector(".btn_trigger")

let pressed = 0;
let triggercnt = 0;

// function myDebounce(cb, delay) {
//     let timer;

//     return function (...args) {
//         clearTimeout(timer)
//         timer = setTimeout(() => {
//             cb(...args)
//         }, delay);
//     }
// }

// const debounced = myDebounce(() => {
//     ++triggercnt;
//     triggered.innerHTML = triggercnt;
// }, 800)

function myThrottle(fn,delay){
    let last = 0;

    return function(...args){
        let now = new Date().getTime();
        if(now - last < delay)return;
        last = now;
        return fn(...args);
    }
}
const Throttled = myThrottle(() => {
    ++triggercnt;
    triggered.innerHTML = triggercnt;
}, 1000)


btn.addEventListener('click', () => {
    btnprss.innerHTML = ++pressed;
    // debounced();
    Throttled();


})