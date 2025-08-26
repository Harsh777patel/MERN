const user ={
    name:'Harsh',
    email:'patelpankaj7677@gmail.com',
    age:21,
    class:'A',
}
console.log(user);
console.log(user.email);
console.log(user['email']);
user.age=24;
user.address='Lucknow';
console.log(user);

console.log(Object.keys(user));
console.log(Object.values(user));


const smartphone={
    brand:'Sumsung',
    model:'S24',
    price:78000,
    colors:['Black','Green','Blue'],
}
console.log(smartphone.price);


//change price of smartphone
//smartphone.price=58000,
console.log(smartphone.price);

//access 2nd color of smartphone
console.log(smartphone.colors[1]);

//add a new color to smartphone
smartphone.colors.push('yellow'),
console.log(smartphone.colors);

//replacing green color with red
smartphone.colors[1]=('red'),
console.log(smartphone.colors);

const smartphoneArray=[{
    brand: 'Apple',
    model:'iphone17',
    price:120000,
    colors:['Black','Green','Blue'],
},
{
     brand: 'iphone',
    model:'iphone14',
    price:78000,
    colors:[' Gray','White','Orange'],
},
{
     brand: 'Vivo',
    model:'V17',
    price:30000,
    colors:['Pink','Dark Black','Light Blue'],
},
{
     brand: 'Moto',
    model:'M30',
    price:48000,
    colors:['Black','Forest yellow','Brown'],
},
{
     brand: 'Samsung',
    model:'s24',
    price:78000,
    colors:['Space Gray','Forest Green','Ocean Blue'],
}]
console.log(smartphoneArray);
// To print specific array
console.log(smartphoneArray[1]);

// To print specific brand in a array
console.log(smartphoneArray[1].brand);

// To print specific colors in a array
console.log(smartphoneArray[1].colors[1]);

//Add a 'red' color to the sumsumg(beginning or ending)
smartphoneArray[4].colors.push('red')
console.log(smartphoneArray[4]);

//Change the price of the iphone 14 to 54999
smartphoneArray[1].price=54999;
console.log(smartphoneArray[1]);

//replace first two color of the apple iphone 17 with 'silver' and 'Ocean'
smartphoneArray[0].colors.splice(0,2,'Silver','Ocean');
console.log(smartphoneArray[0]);

//Find the sum of the 1st and 3rd smartphone price in the array
const sum=(smartphoneArray[0].price+smartphoneArray[2].price);
console.log(sum);

//Add a warranty key with value 2 years to iphone 17
smartphoneArray[0].warranty='2 year';
console.log(smartphoneArray[0]);

//create a new array with only the smartphone brands.
//(Using forEach)
//  const smartphoneBrands=[];
// smartphoneArray.forEach((phone) => {
// smartphoneBrands.push(phone.brand);
// });
//  console.log(smartphoneBrands);

 //using map
 const smartphoneBrands=smartphoneArray.map((phone)=>{
    return phone.brand;
 })
 console.log(smartphoneBrands);
 
 // Filter phone with price less than 75000.
const budgetPhone = smartphoneArray.filter((phone) => {
  return phone.price < 75000;
});
console.log(budgetPhone);

 
 //filter phone with the brand
 const keyword='Apple';
 const filteredPhone =smartphoneArray.filter((Phone)=>{
    return Phone.brand===keyword;
 });
 console.log(filteredPhone);

 //filter with user give small letter of the brand name (suppose user are dummy) 
  const keywords='Apple';
 const filteredPhones =smartphoneArray.filter((Phone)=>{
    return Phone.brand.toLowerCase()===keywords.toLowerCase();
 });
 console.log(filteredPhones);

 //filter with user give few letter of the brand name (suppose user are dummy) 
 const keywor='pl';
 const filteredPhon =smartphoneArray.filter((Phone)=>{
    return Phone.brand.toLowerCase().includes(keywor.toLowerCase());
 });
  console.log(filteredPhon);
