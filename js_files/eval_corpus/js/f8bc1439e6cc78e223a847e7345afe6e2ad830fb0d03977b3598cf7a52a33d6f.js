
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array[0] = 4294967295;
FuzzerInjectionPoint(2);
const v2 = new Float32Array(Float32Array);
FuzzerInjectionPoint(3);
new Int8Array(v2);
FuzzerInjectionPoint(4);