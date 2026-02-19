
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
Array.toString(Array, v1, Int8Array, Array).split(v1);
FuzzerInjectionPoint(3);