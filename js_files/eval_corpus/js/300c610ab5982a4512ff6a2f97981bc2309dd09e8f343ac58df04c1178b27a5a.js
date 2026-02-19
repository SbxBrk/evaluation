
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new ArrayBuffer(1024);
FuzzerInjectionPoint(2);
const v4 = new Float64Array(v3);
FuzzerInjectionPoint(3);
const v6 = new Float32Array(v3);
FuzzerInjectionPoint(4);
v6.set(v4);
FuzzerInjectionPoint(5);