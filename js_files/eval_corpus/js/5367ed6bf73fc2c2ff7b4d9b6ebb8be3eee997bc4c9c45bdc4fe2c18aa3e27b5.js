
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array([11,-65535,1154458564,256,1073741824,-1024]);
FuzzerInjectionPoint(2);
v2[2];
FuzzerInjectionPoint(3);