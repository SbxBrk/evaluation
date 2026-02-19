
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(1024);
FuzzerInjectionPoint(2);
v3.indexOf(9223372036854775807);
FuzzerInjectionPoint(3);