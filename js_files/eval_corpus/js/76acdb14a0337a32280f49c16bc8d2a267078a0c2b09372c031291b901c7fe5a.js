
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(340);
FuzzerInjectionPoint(2);
const v5 = new Float32Array(v3);
FuzzerInjectionPoint(3);
v5.indexOf(4096);
FuzzerInjectionPoint(4);