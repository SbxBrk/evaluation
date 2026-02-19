
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-7,129];
FuzzerInjectionPoint(2);
const v1 = [-25961];
FuzzerInjectionPoint(3);
const v2 = ~v0;
FuzzerInjectionPoint(4);
v1.unshift(v2, v2);
FuzzerInjectionPoint(5);