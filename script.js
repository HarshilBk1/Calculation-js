var h =2,b =2;
var c = 20;
var h = 2,w = 4;
var pi = 3.14, r = 2;
var x = 2 , y = 4 , z = 2;

//Area of Triangle
var areaTriangle = (h * b)/2;
console.log("Area of Triangle : -", +areaTriangle)

//celsius to fahrenheit
var f = (9/5 * c) + 32;
console.log("Temperature in fahrenheit : -", +f);


//Area of Rectangle
var areaRectabgle = h * w;
console.log("Area of Rectangle : -", +areaRectabgle);

//Area of Circle
var areaCircle = pi * r * r;
console.log("Area of Circle : -", +areaCircle);

//formulas
var f1 = (x-y)*(x+y);
console.log('x^2 - y^2 =', f1);

var f2 = x*x - 2*x*y + y*y;
console.log('(x-y)^2 =', f2);

var f3 = x*x+y*y+c*c+2*x*y+2*x*c+2*y*c;
console.log('(x+y+c)^2 =', f3);

var f4 = x*x+y*y+c*c-2*x*y-2*x*c+2;
console.log('(x-y-c)^2 =', f4);

var f5 = (x*x*x) - (3*x*x*y) + (3*y*x*y)- (y*y*y);
console.log('(x-y)^3 =', f5);


// var a=5,b=6,c=7;

// var f1 = (a-b)*(a+b);
// console.log("a^2 - b^2 = "+f1);

// var f2 = a*a - 2*a*b + b*b;
// console.log("(a-b)^2 = "+f2);

// var f3 = a*a+b*b+c*c+2*a*b+2*a*c+2*b*c;
// console.log("(a+b+c)^² = "+f3);

// var f4 = a*a+b*b+c*c-2*a*b-2*a*c+2;
// console.log("(a-b-c)^² = "+f4);

// var f5 = (a*a*a) - (3*a*b) + (3*a*b*a*b)- (b*b*b);
// console.log("(a-b)^³ = "+f5);