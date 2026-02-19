
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array();
FuzzerInjectionPoint(2);
const v4 = { __proto__: v3 };
FuzzerInjectionPoint(3);
v4[Symbol.isConcatSpreadable] = 2014;
FuzzerInjectionPoint(4);
const t3 = v4.concat();
FuzzerInjectionPoint(5);
t3[0] = 2.220446049250313e-16;
FuzzerInjectionPoint(6);