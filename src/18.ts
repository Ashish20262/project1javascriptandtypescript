let P: number = 100000;  
let Rate: number = 12;   
let years: number = 2;   
let R: number = Rate / (12 * 100);  
let N: number = years * 12;         
let EMI: number = (P * R * (1 + R) ** N) / ((1 + R) ** N - 1);

console.log(EMI.toFixed(2));
