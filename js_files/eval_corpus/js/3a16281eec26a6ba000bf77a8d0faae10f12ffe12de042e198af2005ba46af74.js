
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer("1073741825");
FuzzerInjectionPoint(2);
const v5 = new Float32Array(v4, Float32Array, 14);
FuzzerInjectionPoint(3);
v5.lastIndexOf(14);
FuzzerInjectionPoint(4);