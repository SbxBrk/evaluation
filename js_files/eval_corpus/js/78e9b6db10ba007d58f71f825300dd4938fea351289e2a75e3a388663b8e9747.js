
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(5);
FuzzerInjectionPoint(2);
v2[v2.join(1600 + 1600)] /= 127;
FuzzerInjectionPoint(3);