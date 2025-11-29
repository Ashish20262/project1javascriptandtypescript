
let pb: number = 1000;   // Principal
let rb: number = 10;     // Rate of Interest
let tb: number = 2;      // Time (years)

let resultb: number = pb * (1 + rb / 100) ** tb - pb;  
// Compound Interest (CI) = P(1 + R/100)^T − P

console.log(resultb);
