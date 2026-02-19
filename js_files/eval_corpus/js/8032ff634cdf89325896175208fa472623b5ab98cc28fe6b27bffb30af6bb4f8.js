
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(257);
FuzzerInjectionPoint(2);
2248 ** v3.join("b");
FuzzerInjectionPoint(3);