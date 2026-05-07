Array.prototype.myfilter = function (callback, thisArg) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + "is not a type of function");
  }
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (callback.call(thisArg, this[i], i, this)) {
        result.push(this[i]);
      }
    }
  }
  return result;
};

const arrData = [1, 30, 29, 45, 28, 26, 80];

console.log(
  arrData.myfilter((x) => {
    return x > 25;
  }),
);
