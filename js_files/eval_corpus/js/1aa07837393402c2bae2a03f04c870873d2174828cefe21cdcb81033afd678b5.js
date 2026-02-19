
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 5;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
v1 *= 50;
FuzzerInjectionPoint(4);
const v5 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(5);
const v7 = constructor(Math, Math, constructor);
FuzzerInjectionPoint(6);
v7.roundingIncrement = v1;
FuzzerInjectionPoint(7);
v7.maximumFractionDigits = v5;
FuzzerInjectionPoint(8);
const v9 = v7.Intl.NumberFormat;
FuzzerInjectionPoint(9);
v9(v9, v7);
FuzzerInjectionPoint(10);