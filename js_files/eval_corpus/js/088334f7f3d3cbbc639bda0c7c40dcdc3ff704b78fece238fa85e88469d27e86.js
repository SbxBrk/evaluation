
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 5;
FuzzerInjectionPoint(2);
v1 *= 50;
FuzzerInjectionPoint(3);
const v4 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(4);
const v6 = constructor(constructor, 2387);
FuzzerInjectionPoint(5);
v6.roundingIncrement = v1;
FuzzerInjectionPoint(6);
v6.maximumFractionDigits = v4;
FuzzerInjectionPoint(7);
const v8 = v6.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v8(v8, v6);
FuzzerInjectionPoint(9);