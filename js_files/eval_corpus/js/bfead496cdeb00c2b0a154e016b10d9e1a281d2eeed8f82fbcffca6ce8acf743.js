
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(2157);
FuzzerInjectionPoint(2);
const v4 = Object.seal(v2);
FuzzerInjectionPoint(3);
v4.pop(Array, v2, 2157, v4);
FuzzerInjectionPoint(4);