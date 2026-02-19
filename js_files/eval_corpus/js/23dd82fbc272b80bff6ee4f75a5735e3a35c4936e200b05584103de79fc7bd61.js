
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Int16Array[11];
FuzzerInjectionPoint(2);
const v4 = new Int8Array(64);
FuzzerInjectionPoint(3);
v4[59] = v1;
FuzzerInjectionPoint(4);