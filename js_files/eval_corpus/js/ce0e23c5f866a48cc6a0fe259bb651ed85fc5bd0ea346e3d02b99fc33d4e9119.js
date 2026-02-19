
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.iterator;
FuzzerInjectionPoint(2);
JSON.stringify({ d: v1 });
FuzzerInjectionPoint(3);