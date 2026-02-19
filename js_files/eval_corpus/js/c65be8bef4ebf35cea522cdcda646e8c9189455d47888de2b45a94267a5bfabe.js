
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array();
FuzzerInjectionPoint(2);
v2[-2] = -9.903836010710966;
FuzzerInjectionPoint(3);