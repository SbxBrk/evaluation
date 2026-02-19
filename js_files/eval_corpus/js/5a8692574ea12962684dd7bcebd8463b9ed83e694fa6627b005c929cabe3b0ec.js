
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Aa|bc/mdi.constructor;
FuzzerInjectionPoint(2);
v1.$4 = v1;
FuzzerInjectionPoint(3);