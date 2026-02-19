
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(1000);
FuzzerInjectionPoint(2);
const v4 = { __proto__: v3, ...v3 };
FuzzerInjectionPoint(3);
1 in v3;
FuzzerInjectionPoint(4);