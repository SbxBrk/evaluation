
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(153);
FuzzerInjectionPoint(2);
v3.lastIndexOf(-7.964074527478983e+307);
FuzzerInjectionPoint(3);