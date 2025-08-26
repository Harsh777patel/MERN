const arr =[1,2,3,4,5,6,7,8,9,10,];
//For loop
for(let i=0;i<arr.length;i++){
  console.log(arr[i]);
}


//for of loop


for(let i of arr){
   console.log(i+5); 
}

//for Each loop


arr.forEach( (a,b,c)=>{
    console.log(a,b,c);
})



const sqr=[];
arr.forEach((e)=>{
sqr.push(e*e);
})
console.log(sqr);


//Even 


const even=[];
arr.forEach((e)=>{
    if (e % 2 === 0 ){
even.push(e);
}  
})
console.log(even);

//const prices=[850, 250, 1260, 500, 80]

//1.find the sum of all prices
const prices = [250, 600, 150, 800, 450, 700];
let sum = 0;
for (let i = 0; i < prices.length; i++) {
  sum += prices[i];
}
console.log("Total sum of prices:", sum);

 // 2. Store prices greater than 500 in a new array
let greaterThan500 = [];
for (let i = 0; i < prices.length; i++) {
  if (prices[i] > 500) {
    greaterThan500.push(prices[i]);
  }
}
console.log("Prices greater than 500:", greaterThan500);
