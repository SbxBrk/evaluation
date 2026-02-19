
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
v1.set(v1);
FuzzerInjectionPoint(3);
v1.delete(v1);
FuzzerInjectionPoint(4);