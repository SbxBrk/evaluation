
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array([1000000.0,6.656718463651471e+307,1.0,42385.668316695606]);
FuzzerInjectionPoint(2);
v2.toSorted();
FuzzerInjectionPoint(3);