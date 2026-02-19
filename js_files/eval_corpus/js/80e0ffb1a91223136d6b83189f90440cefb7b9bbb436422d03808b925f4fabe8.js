
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(2);
const v6 = constructor();
FuzzerInjectionPoint(3);
v6.roundingIncrement = 10;
FuzzerInjectionPoint(4);
v6.maximumFractionDigits = v3;
FuzzerInjectionPoint(5);
const v8 = v6.Intl.NumberFormat;
FuzzerInjectionPoint(6);
v8(v8, v6).formatRangeToParts(1073741823, 1073741823);
FuzzerInjectionPoint(7);