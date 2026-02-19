
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(2);
const v6 = constructor(10, Math);
FuzzerInjectionPoint(3);
v6.roundingIncrement = 10;
FuzzerInjectionPoint(4);
v6.maximumFractionDigits = v4;
FuzzerInjectionPoint(5);
const v8 = v6.Intl.NumberFormat;
FuzzerInjectionPoint(6);
v8(v8, v6).format(-1.0);
FuzzerInjectionPoint(7);