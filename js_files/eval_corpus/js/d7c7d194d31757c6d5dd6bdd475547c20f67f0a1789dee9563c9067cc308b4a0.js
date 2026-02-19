
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 256;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);
const v6 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(5);
const v8 = constructor();
FuzzerInjectionPoint(6);
v8.roundingIncrement = 5;
FuzzerInjectionPoint(7);
v8.maximumFractionDigits = v6;
FuzzerInjectionPoint(8);
const v10 = v8.Intl.NumberFormat;
FuzzerInjectionPoint(9);
v10(v10, v8).format(v0);
FuzzerInjectionPoint(10);