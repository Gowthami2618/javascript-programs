//apply method
const productInfo = {
  productDetails: function (rating, price) {
    return this.pid + " " + this.pname + " " + rating + " " + price;
  },
};
const product = {
  pid: "P101",
  pname: "Laptop",
};
console.log(productInfo.productDetails.apply(product, [4, 30000]));
