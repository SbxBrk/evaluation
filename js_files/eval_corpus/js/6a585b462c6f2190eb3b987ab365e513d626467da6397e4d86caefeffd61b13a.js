
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(3);
FuzzerInjectionPoint(2);
v3.indexOf(3, 1707003711);
FuzzerInjectionPoint(3);