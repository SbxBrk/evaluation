
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(66);
FuzzerInjectionPoint(2);
v3.indexOf(-128);
FuzzerInjectionPoint(3);