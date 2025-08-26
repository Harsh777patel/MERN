function addNums(a,b){
   var c=a+b;
    console.log(c);   
}
addNums(40,24);
// console.log(c);

// function addnums(a,b){
//  var c=a+b;
//     console.log(c);   
// }
// addnums(40,24);

//1.write a program to check if a number is prime
// function isPrime(num) {
//   if (num <= 1) return false;
//   for (let i = 2; i <=num-1; i++) {
//     if (num % i === 0) return false;
//   }
//   return true;
// }
// console.log(isPrime(7));  
// console.log(isPrime(10)); 

// //2.write a program to check if a number palindrome
//  function isPalindrome(num) {
//     let originalNum = num.toString();      
//     let reverseNum = originalNum.split('').reverse().join(''); 
//     return originalNum === reverseNum;  
// }
// let number = 121;
// if (isPalindrome(number)) {
//     console.log(number + " is a palindrome.");
// } else {
//     console.log(number + " is not a palindrome.");
// }

// //3.write a program to check if a number is armstrong

// //4.write a program to print all prime no. in range 10-300
// function isPrime(num) {
//     if (num < 2) return false; 
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) return false; 
//     }
//     return true;
// }
// for (let i = 10; i <= 300; i++) {
//     if (isPrime(i)) {
//         console.log(i);
//     }
// }

// const avg = fuction(a, b, c){
//    const  res = (a + b + c) /3;
//    console.log(res);  
// }
// avg (74, 54, 83);
// const avg = fuction(a, b, c)
// {
//    const  res = (a + b + c) /3;
//    //console.log(res); 
//    return res; 
// }
// const ans =avg (74, 54, 83);
// console.log(ans);
function addNums(a,b){
    var c=a+b;
   console.log(c);
   
}
const avg = function (a,b,c)
{
  const  res = (a + b + c) /3;
   //console.log(res); 
   return res;  
}
const ans =avg (74,54,83);
console.log(ans);

const factorial = (n)=>{
   let fact =1;
   for(let i=1;i<=n;i++){
      fact = fact *1;

   }
return fact;
}
const fact5 =factorial(5);
console.log(fact5);


