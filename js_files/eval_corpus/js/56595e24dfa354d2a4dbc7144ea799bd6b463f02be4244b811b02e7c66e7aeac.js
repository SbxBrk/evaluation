
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
const v2 = v1.toLocaleString(Array, v1);
FuzzerInjectionPoint(3);
v2.toLowerCase().localeCompare(v2, Array);
FuzzerInjectionPoint(4);