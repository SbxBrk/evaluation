
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("undefined").constructor;
FuzzerInjectionPoint(2);
const v3 = v2.fromCharCode(181);
FuzzerInjectionPoint(3);
v3.toLocaleUpperCase(v2, v3, 181, v3);
FuzzerInjectionPoint(4);