a=[1,2,3,4,5,6,7,8,9,10];
b=a // This line creates a reference to the same array object;
console.log(b);
a.pop();
console.log(a);
console.log(b);
// The output will show that both 'a' and 'b' reflect the same changes