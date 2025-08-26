const myarr = [354, 'hello', true,null];

console.log(myarr);
console.log(Array.isArray(myarr));

const movies = ['avenger','my fault','spiderman','superman','bhagam bhag','quit']
//indexing
console.log(movies[3]);
console.log(movies.indexOf('quit'));
console.log(movies.at(-2));
console.log(movies.at(3));

//replacing
movies[1]='your fault';
console.log(movies);
//slicing

console.log(movies.slice(2,5));
console.log(movies.slice(2,50));
console.log(movies.slice(2));

//add an element
movies.push('Final Destination')//add to be end
movies.unshift('Batman')//addto the beginning
console.log(movies);

//Remove an element
movies.pop();//remove from the end
movies.shift();//remove from the biginning
console.log(movies);

//splice
//movies.splice(2,2);//remove 1 element at index 2
//movies.splice(2,1, 'Black Panther' ,'Black Window');//remove 1 element at index 2 and add two new element

//movies.splice(2,0,'Black Panther' ,'Black Window');//add two new element at index 2

console.log(movies.length);

console.log(movies);
