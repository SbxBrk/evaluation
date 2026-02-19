
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer("1073741825");
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v5, Float32Array, 14);
FuzzerInjectionPoint(3);
new Int32Array(v6);
FuzzerInjectionPoint(4);