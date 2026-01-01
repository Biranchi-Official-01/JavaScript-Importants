//  Loops 
// --> Loops are the programming tools used to repeadly execute a block of code until they met the satisfied Condition.
// (ek code ye processs ku bar bar na likh kr multiple time chalane ke liy euse hota hay loops.)


// mainly Loops are Considered 3 types :
// -----------------------------------
// 1. for
// ------>
// for(start; end; change)
// ex:-
// for(let i =1; i<101; i++){
//     console.log(i)
// }


// 2. while
// -------->
// start
// while(end){
//     //code
//     change
// }
// ex:-
// let i = 1;
// while(i < 50){
//     console.log(i)
//     i++;
// }



// 3. do-while
// ----------->
// In this loop Do run one time , this process is permanent
// start
// do{
//     change
// }
// while(end);
// ex:-
// let i = 10;
// do{
//     console.log(i);
//     i++;
// }
// while(i>20);



//  Two main Conditions
// Break or continue
// break : Exit loop completely
// continue : Skip current iteration and move to next
// ex:-
// for(let i = 1; i<200; i++){
//     console.log(i)
//     if(i===50){
//         break(Exit loop completely)
//     }
// }

// for(let i = 1; i<200; i++){
//     if(i===50){
//         continue(Skip current iteration and move to next)
//     }
//     console.log(i)
// }


// Easy Practice Questions
// Q1. print Numbers from 1 to 10 using For loop.
// for (let i=1; i<11; i++){
//     console.log(i)
// }

// Q2. print Numbers from 10 to 1 using while loop.
// let i = 10;
// while(i>0){
//     console.log(i);
//     i--
// }

// Q3. print Even Numbers from 1 to 20 using a for loop.
// for(let i=1; i<21; i++){
//     if(i%2 === 0){
//         console.log(i);
//     }
// }

// Q4. print Odd Numbers from 1 to 15 using a while loop.
// let i = 1;
// while(i<16){
//     if(i%2 != 0){
//         console.log(i);  
//     }
//     i++
// }

// Q5. print The Multiplication Tabe of 5.
// let a = 5
// for (let i = 1; i<11; i++){
//     console.log(`${a} x ${i} = ${i*a}`);
// }

// Q6. find the sum of the numbers 1 to 100 using a loop.
// let sum = 0
// for(let i =1; i<101; i++){
//     sum+=i;
// }
// console.log(sum);

// Q7. print all the numbers between 1 to 50 that are divisible by 3.
// for(let i=1; i<51; i++){
//     if(i%3 === 0){
//         console.log(i);
//     }
// }


// Q8. Ask the user for a number add print wheather each number 1 to that number is even or odd.

// let val = prompt("Enter a Number :-")

// for (let i =1; i<=val; i++){
//     if(val%2===0){
//         console.log(`${val} is Even`);
//     }
//     else{
//         console.log(`${val} is Odd`)
//     }
// }

// Q9. Count how many numbers are between 1 to 100 are divisible by both 3 and 5.
let Count=0;
for(let i =1; i<101; i++){
    if(i%3 ===0 && i%5 === 0){
        // console.log(i);
        Count++
    }
}
console.log(Count)
