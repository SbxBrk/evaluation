
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(257);
FuzzerInjectionPoint(2);
v2.fill();
FuzzerInjectionPoint(3);