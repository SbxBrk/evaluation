
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(?=.)/vs;
FuzzerInjectionPoint(2);
const v3 = new Date();
FuzzerInjectionPoint(3);
v3.setUTCFullYear(v1, 234, 234);
FuzzerInjectionPoint(4);
v3.setUTCMinutes(234, 234);
FuzzerInjectionPoint(5);