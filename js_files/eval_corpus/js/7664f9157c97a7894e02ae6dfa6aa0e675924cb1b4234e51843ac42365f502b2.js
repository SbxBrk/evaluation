
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(1293);
FuzzerInjectionPoint(2);
v2.join().toUpperCase();
FuzzerInjectionPoint(3);