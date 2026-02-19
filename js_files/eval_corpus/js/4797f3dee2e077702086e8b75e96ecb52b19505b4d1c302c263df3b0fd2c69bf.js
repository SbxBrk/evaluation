
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 10;
FuzzerInjectionPoint(2);
v2 *= 5;
FuzzerInjectionPoint(3);
const v5 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(4);
const v7 = constructor();
FuzzerInjectionPoint(5);
v7.roundingIncrement = v2;
FuzzerInjectionPoint(6);
v7.maximumFractionDigits = v5;
FuzzerInjectionPoint(7);
const v9 = v7.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v9(v9, v7).formatRange(-1, 2387);
FuzzerInjectionPoint(9);