
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(11);
FuzzerInjectionPoint(2);
v3.includes(9.454312394873982e+307);
FuzzerInjectionPoint(3);