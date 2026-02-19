
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array[1] = -65536 >>> -65536;
FuzzerInjectionPoint(2);
const v4 = new Float32Array(Uint8Array);
FuzzerInjectionPoint(3);
new Uint16Array(v4);
FuzzerInjectionPoint(4);