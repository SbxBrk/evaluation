
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(2);
const v5 = constructor(constructor, 10, v3, constructor);
FuzzerInjectionPoint(3);
v5.roundingIncrement = 10;
FuzzerInjectionPoint(4);
v5.maximumFractionDigits = v3;
FuzzerInjectionPoint(5);
const v7 = v5.Intl.NumberFormat;
FuzzerInjectionPoint(6);
v7(v7, v5).formatRange(v3, v3);
FuzzerInjectionPoint(7);