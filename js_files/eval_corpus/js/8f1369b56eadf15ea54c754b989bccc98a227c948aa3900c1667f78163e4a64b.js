
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(3);
FuzzerInjectionPoint(2);
Int16Array <<= Int16Array;
FuzzerInjectionPoint(3);
v2.lastIndexOf(Int16Array);
FuzzerInjectionPoint(4);