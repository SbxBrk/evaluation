
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-7,129];
FuzzerInjectionPoint(2);
const v2 = [-25961];
FuzzerInjectionPoint(3);
v2[2] = 87;
FuzzerInjectionPoint(4);
const v3 = ~v1;
FuzzerInjectionPoint(5);
v2.unshift(v3, v3);
FuzzerInjectionPoint(6);