
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-10];
FuzzerInjectionPoint(2);
const v3 = undefined ** undefined;
FuzzerInjectionPoint(3);
({ __proto__: v1 }).includes(v3);
FuzzerInjectionPoint(4);