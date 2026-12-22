

const searchInput = document.getElementById("search");
const results = document.getElementById("results");
const status = document.getElementById("status");



function search(query) {

    status.innerText = "Searching...";

    console.log("API Called:", query);

    results.innerText = `Search Result: ${query}`;

    status.innerText = "Search Completed";

}


// Debounce implementation

function debounce(fn, delay) {

    let timer;

    return function (...args) {

        clearTimeout(timer);

        timer = setTimeout(() => {

            fn(...args);

        }, delay);

    };

}


const debouncedSearch = debounce(search, 500);


// Event listener

searchInput.addEventListener("input", (e) => {
    debouncedSearch(e.target.value);

});
