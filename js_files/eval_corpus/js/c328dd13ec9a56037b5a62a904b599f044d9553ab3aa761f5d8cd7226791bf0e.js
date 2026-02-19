
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
v0 *= v0;
FuzzerInjectionPoint(3);
const v3 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(4);
const v5 = constructor(Math, constructor, constructor, constructor, v0);
FuzzerInjectionPoint(5);
v5.roundingIncrement = v0;
FuzzerInjectionPoint(6);
v5.maximumFractionDigits = v3;
FuzzerInjectionPoint(7);
const v7 = v5.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v7(v7, v5).formatToParts(v3);
FuzzerInjectionPoint(9);