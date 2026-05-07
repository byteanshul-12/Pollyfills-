Array.prototype.myflat = function (depth = 1) {
  const result = [];
  function flatter(arr, currentDepth) {
    for (let i = 0; i < arr.length; i++) {
      const value = arr[i];
      if (Array.isArray(value) && currentDepth > 0) {
        flatter(value, currentDepth - 1);
      } else {
        result.push(value);
      }
    }
  }
  flatter(this, depth);
  return result;
};

const arr = [1, [2, [3, [4]]]];

console.log(arr.myflat());
console.log(arr.myflat(2));
console.log(arr.myflat(Infinity));
