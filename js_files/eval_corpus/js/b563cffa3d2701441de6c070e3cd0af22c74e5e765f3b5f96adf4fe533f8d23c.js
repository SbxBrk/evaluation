
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(2);
const v5 = new Int32Array(v3);
FuzzerInjectionPoint(3);
v5.indexOf(-786489125);
FuzzerInjectionPoint(4);