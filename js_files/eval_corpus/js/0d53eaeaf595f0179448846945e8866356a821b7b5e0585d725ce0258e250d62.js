
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array([Date]);
FuzzerInjectionPoint(2);
v3.reverse();
FuzzerInjectionPoint(3);