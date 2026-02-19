
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(4034);
FuzzerInjectionPoint(2);
v3[1607] = undefined;
FuzzerInjectionPoint(3);