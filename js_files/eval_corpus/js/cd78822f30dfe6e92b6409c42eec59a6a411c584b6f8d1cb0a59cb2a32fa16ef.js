
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(8);
FuzzerInjectionPoint(2);
const v5 = new Float64Array(v3);
FuzzerInjectionPoint(3);
v5.lastIndexOf(-14614);
FuzzerInjectionPoint(4);