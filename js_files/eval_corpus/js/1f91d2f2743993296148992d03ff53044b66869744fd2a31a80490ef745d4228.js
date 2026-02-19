
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(1000);
FuzzerInjectionPoint(2);
v2.slice();
FuzzerInjectionPoint(3);