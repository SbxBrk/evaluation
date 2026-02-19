
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /(x)(x)(x)\1*\c~/iy.__proto__;
FuzzerInjectionPoint(2);
v2[257] **= v2;
FuzzerInjectionPoint(3);