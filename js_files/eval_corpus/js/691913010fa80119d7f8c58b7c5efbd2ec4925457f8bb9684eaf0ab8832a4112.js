
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new SharedArrayBuffer(SharedArrayBuffer, SharedArrayBuffer);
FuzzerInjectionPoint(2);
v1.byteLength;
FuzzerInjectionPoint(3);