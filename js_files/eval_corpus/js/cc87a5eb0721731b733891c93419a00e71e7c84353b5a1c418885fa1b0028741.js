
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(2);
const v5 = constructor();
FuzzerInjectionPoint(3);
v5.roundingIncrement = 5;
FuzzerInjectionPoint(4);
v5.maximumFractionDigits = v3;
FuzzerInjectionPoint(5);
const v6 = v5.Intl;
FuzzerInjectionPoint(6);
const v7 = v6.NumberFormat;
FuzzerInjectionPoint(7);
const v8 = v7(v7, v5);
FuzzerInjectionPoint(8);
v8.resolvedOptions(v7, 5, v6, v8);
FuzzerInjectionPoint(9);