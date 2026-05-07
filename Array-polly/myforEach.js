Array.prototype.myforEach = function (callback, thisArgs) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + "is not type of function");
  }
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      callback.call(this[i], i, this);
    }
  }
};

const arrData = [1, 2, 3, 4, 5, 6, 7, 8, 9];

console.log(
  arrData.myforEach((x) => {
    console.log(x);
  }),
);
