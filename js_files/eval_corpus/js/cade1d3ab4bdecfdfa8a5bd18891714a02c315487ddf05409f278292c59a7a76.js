
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date();
FuzzerInjectionPoint(2);
v3.setUTCHours(8, Int16Array, 2147483647);
FuzzerInjectionPoint(3);