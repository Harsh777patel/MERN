//write a program to print a number is even or odd?
//  a = 56;
// if (a % 2 === 0 ){
//     console.log('even');
// } else{
//     console.log('odd');
// }

// write a program to print a number is even or odd with msg?
// a = 56;
// if (a % 2 === 0 ){
//     msg='Hasrh';
//     console.log('even');
// } else{
//     console.log('odd');
// }console.log(msg);


// a = 56;
// if (a % 2 === 0 ){
//   let msg='Hasrh';
//   const pi=3.14;
//     console.log('even');
// } else{
//     console.log('odd');
   

// }console.log(pi);
// 1. write a program check if a num is divisible by 7 and 11
// let num= 77;
// if (num % 7 === 0 && num % 11 === 0) {
//     console.log(num+" divisible by 7 and 11");
// } else {
//     console.log(num+" not divisible  by 7 and 11" );
// }


// 2.write to program to check if person is elegible for DL
//  const age= 19;
// if (age>=18) {
//     console.log( "eligible");
// } else{
//     console.log(" not eligible " );
// }


// 3.write a program to check if a number is perfect square-Number.isInteger
//  const num=49;
//  const sqrt = num**0.5;
//  console.log(sqrt);
//  if(Number.isInteger(sqrt)){
//     console.log('perfect sqrt');
//  }else{
//     console.log('not perfect sqrt');
//  }


// 4. write to print grade=(100-90):A(89-70):B,(69-40):C, Fail
let num = 30; 
if (num >= 90 && num<=100) {
    console.log("Grade: A");
} else if (num >= 70 && num<=89) {
    console.log("Grade: B");
}else  if (num >= 40 && num<=69) {
    console.log("Grade: C");
}else if (num<=40) {
    console.log("Grade: Fail");
} else {
    console.log("Invalid Marks");
}
