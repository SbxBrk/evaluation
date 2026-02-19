
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 10;
FuzzerInjectionPoint(2);
v1 *= 5;
FuzzerInjectionPoint(3);
const v4 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(4);
const v7 = constructor(Math, Math, 1073741823, 1073741823, 1073741823);
FuzzerInjectionPoint(5);
v7.roundingIncrement = v1;
FuzzerInjectionPoint(6);
v7.maximumFractionDigits = v4;
FuzzerInjectionPoint(7);
const v9 = v7.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v9(v9, v7).formatRangeToParts(1073741823, 1073741823);
FuzzerInjectionPoint(9);