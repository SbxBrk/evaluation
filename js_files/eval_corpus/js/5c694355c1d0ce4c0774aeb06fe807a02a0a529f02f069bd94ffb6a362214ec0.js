
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(129);
FuzzerInjectionPoint(2);
v2[108] = 67;
FuzzerInjectionPoint(3);
v2.toSorted();
FuzzerInjectionPoint(4);