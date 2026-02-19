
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
const v8 = v5.Intl.NumberFormat;
FuzzerInjectionPoint(6);
v8(v8, v5).format("9223372036854775807");
FuzzerInjectionPoint(7);