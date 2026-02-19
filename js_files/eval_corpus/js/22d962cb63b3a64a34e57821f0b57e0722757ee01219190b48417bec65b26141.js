
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { __proto__: null };
FuzzerInjectionPoint(2);
({ __proto__: v1 }).a;
FuzzerInjectionPoint(3);