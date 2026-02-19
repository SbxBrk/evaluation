
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Int8Array % -4294967295;
FuzzerInjectionPoint(2);
const v4 = new Int8Array(14);
FuzzerInjectionPoint(3);
v4.lastIndexOf(v2);
FuzzerInjectionPoint(4);