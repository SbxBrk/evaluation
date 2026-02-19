
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Math.max(256, 2387);
FuzzerInjectionPoint(2);
const v5 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(3);
const v7 = constructor();
FuzzerInjectionPoint(4);
v7.roundingIncrement = 5;
FuzzerInjectionPoint(5);
v7.maximumFractionDigits = v5;
FuzzerInjectionPoint(6);
const v9 = v7.Intl.NumberFormat;
FuzzerInjectionPoint(7);
v9(v9, v7).format(v4);
FuzzerInjectionPoint(8);