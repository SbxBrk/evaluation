
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[Symbol.isConcatSpreadable] = Array;
FuzzerInjectionPoint(3);
const t2 = ({ __proto__: v2 }).concat();
FuzzerInjectionPoint(4);
t2[1] = 2.220446049250313e-16;
FuzzerInjectionPoint(5);