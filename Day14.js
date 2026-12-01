// Implement debounce

function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      console.log("debounce");
      callback(...args);
    }, delay);
  };
}

function search(value) {
  console.log("search", value);
}

const debouncedSearch = debounce(search, 500);
debouncedSearch("R");
debouncedSearch("Re");
debouncedSearch("React");
