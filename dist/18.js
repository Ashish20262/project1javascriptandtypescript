"use strict";
var P = 100000;
var Rate = 12;
var years = 2;
var R = Rate / (12 * 100);
var N = years * 12;
var EMI = (P * R * Math.pow((1 + R), N)) / (Math.pow((1 + R), N) - 1);
console.log(EMI.toFixed(2));
