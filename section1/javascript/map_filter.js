const nums = [3,8,9,6,12,7];
const sqrNums= nums.map((a)=>{
    return a**2;
})
console.log(sqrNums);



//create an arrays with each element multiply by 2
const num = [3,8,9,6,12,7];
const multiNum= num.map((a)=>{
    return a*2;
})
console.log(multiNum);



//print only integer in prices
const prices=['₹345.45','₹123.5','₹68.973','₹456','₹789.99'];
const intnums= prices.map((a)=>{
    return parseInt(a.slice(1));
})
console.log(intnums);



//filter
const oddnums= nums.filter((n)=>{
return n % 2!==0;
})
console.log(oddnums);



//print prices greater than 600 and less than 2000
const prices2=[3400,1300,500,120,5600,800];
const pri=prices2.filter((p)=>{
    return p>600 &&p<2000;
})
console.log(pri);



const friends=['raju','pinki','kaliya','chintoo','jaadoo'];
const goodfriends = friends.filter((f)=>{
    return f.length>5;
})
console.log(goodfriends);



console.log('abc'.toUpperCase());
const upper= num.map((a)=>{
    return a.to;
})
console.log(upper);


const names=['Shreya Kumari',' Aditya Verma','Hari Reshmi','Anchal Shukla','Ram Prasad Yadav'];
const firstname= names.map((a)=>{
    return a.split(' ')[0];
})
console.log(firstname);
