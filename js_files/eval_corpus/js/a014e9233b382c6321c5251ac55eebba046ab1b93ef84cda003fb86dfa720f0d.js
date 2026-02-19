
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
const v3 = v2.setUTCFullYear(512);
FuzzerInjectionPoint(3);
v2.toLocaleTimeString(v3, v3);
FuzzerInjectionPoint(4);