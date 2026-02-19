
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0.024901190117404548;
FuzzerInjectionPoint(2);
const v2 = v1++;
FuzzerInjectionPoint(3);
const v6 = Math.atan2(5, 2387);
FuzzerInjectionPoint(4);
const v8 = constructor(5, v2, v6);
FuzzerInjectionPoint(5);
v8.roundingIncrement = 5;
FuzzerInjectionPoint(6);
v8.maximumFractionDigits = v6;
FuzzerInjectionPoint(7);
const v10 = v8.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v10(v10, v8).formatRangeToParts(9007199254740992, v1);
FuzzerInjectionPoint(9);