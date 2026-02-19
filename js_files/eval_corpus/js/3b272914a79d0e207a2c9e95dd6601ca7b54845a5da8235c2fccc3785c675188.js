
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(2);
const v7 = constructor(64, v5);
FuzzerInjectionPoint(3);
v7.roundingIncrement = 5;
FuzzerInjectionPoint(4);
v7.maximumFractionDigits = v5;
FuzzerInjectionPoint(5);
const v9 = v7.Intl.NumberFormat;
FuzzerInjectionPoint(6);
v9(v9, v7).formatRange(255, 64);
FuzzerInjectionPoint(7);