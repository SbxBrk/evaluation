
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("undefined").constructor;
FuzzerInjectionPoint(2);
v2.fromCharCode(305).toLocaleUpperCase(v2);
FuzzerInjectionPoint(3);