
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(5);
FuzzerInjectionPoint(2);
Math.constructor.entries(v2);
FuzzerInjectionPoint(3);