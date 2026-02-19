
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(2459);
FuzzerInjectionPoint(2);
v2.slice(-1.0 << -1.0, 6);
FuzzerInjectionPoint(3);