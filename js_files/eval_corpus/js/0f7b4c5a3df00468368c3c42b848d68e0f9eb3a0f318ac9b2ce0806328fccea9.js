
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = Math.max(256, 2387);
FuzzerInjectionPoint(2);
const v5 = v4--;
FuzzerInjectionPoint(3);
v4--;
FuzzerInjectionPoint(4);
const v7 = Math.atan2(2387, 2387);
FuzzerInjectionPoint(5);
const v9 = constructor(v5, 2387, constructor, v4, Math);
FuzzerInjectionPoint(6);
v9.roundingIncrement = 5;
FuzzerInjectionPoint(7);
v9.maximumFractionDigits = v7;
FuzzerInjectionPoint(8);
const v11 = v9.Intl.NumberFormat;
FuzzerInjectionPoint(9);
v11(v11, v9).format(v4);
FuzzerInjectionPoint(10);