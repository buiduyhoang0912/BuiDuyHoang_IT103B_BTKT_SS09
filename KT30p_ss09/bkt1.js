let orders = ["Đơn hàng A" , "Đơn hàng B" , "Đơn hàng C" , "Đơn hàng D" , "Đơn hàng E"]
let revenues = [1500 , 2800 , 1200 , -500 , 3200]
const donhangam = revenues.some(function(revenue) {
    return revenue < 0;
});

console.log("Có đơn hàng âm:", donhangam);
const tren500 = revenues.every(function(revenue) {
    return revenue > 500;
});
console.log("Tất cả trên 500:", tren500);
const loinhuanrong = revenues.map(function(revenue) {
    return revenue * 0.9;
});
console.log("Lợi nhuận ròng:", loinhuanrong);
const tongloinhuanrong = loinhuanrong.reduce(function(sum, currentValue) {
    return sum + currentValue;
}, 0);
console.log("Tổng lợi nhuận ròng:", tongloinhuanrong);
