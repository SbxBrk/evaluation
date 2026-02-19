
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = Math.max(256, 2387);
FuzzerInjectionPoint(2);
v4--;
FuzzerInjectionPoint(3);
const v6 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(4);
const v8 = constructor();
FuzzerInjectionPoint(5);
v8.roundingIncrement = 5;
FuzzerInjectionPoint(6);
v8.maximumFractionDigits = v6;
FuzzerInjectionPoint(7);
const v10 = v8.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v10(v10, v8).format(v4);
FuzzerInjectionPoint(9);