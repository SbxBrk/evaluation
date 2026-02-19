
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4];
FuzzerInjectionPoint(2);
const v3 = Array(2914);
FuzzerInjectionPoint(3);
v3.__proto__ = v0;
FuzzerInjectionPoint(4);
Int8Array.from(v3);
FuzzerInjectionPoint(5);