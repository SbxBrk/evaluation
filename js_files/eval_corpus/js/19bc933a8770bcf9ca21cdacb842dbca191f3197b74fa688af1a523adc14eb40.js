
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 10;
FuzzerInjectionPoint(2);
v2 *= 5;
FuzzerInjectionPoint(3);
const v5 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(4);
const v8 = constructor();
FuzzerInjectionPoint(5);
v8.roundingIncrement = v2;
FuzzerInjectionPoint(6);
v8.maximumFractionDigits = v5;
FuzzerInjectionPoint(7);
const v10 = v8.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v10(v10, v8).formatRangeToParts(256, -9007199254740991);
FuzzerInjectionPoint(9);