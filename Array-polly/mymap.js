Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};

const data = [1, 2, 3];

const multiplier = data.myMap((x) => x * 2);

console.log(multiplier);
