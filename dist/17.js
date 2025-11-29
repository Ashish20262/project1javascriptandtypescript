"use strict";
var pb = 1000; // Principal
var rb = 10; // Rate of Interest
var tb = 2; // Time (years)
var resultb = pb * Math.pow((1 + rb / 100), tb) - pb;
// Compound Interest (CI) = P(1 + R/100)^T − P
console.log(resultb);
