
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(2);
const t1 = v0.constructor;
FuzzerInjectionPoint(3);
new t1(v0);
FuzzerInjectionPoint(4);