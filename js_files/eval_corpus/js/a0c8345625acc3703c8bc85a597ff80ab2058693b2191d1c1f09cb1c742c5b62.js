
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v2 = v1.size;
FuzzerInjectionPoint(3);
const v4 = new Date();
FuzzerInjectionPoint(4);
v4.setFullYear(v2);
FuzzerInjectionPoint(5);
v4.setFullYear(v2, v2);
FuzzerInjectionPoint(6);