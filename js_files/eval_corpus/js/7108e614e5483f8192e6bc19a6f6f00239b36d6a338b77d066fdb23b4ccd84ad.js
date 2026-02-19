
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /y/usi;
FuzzerInjectionPoint(2);
const v2 = /a$Va+b3(x)(x)(x)\3/mvg;
FuzzerInjectionPoint(3);
(typeof 2.0).replace(v1, v2);
FuzzerInjectionPoint(4);