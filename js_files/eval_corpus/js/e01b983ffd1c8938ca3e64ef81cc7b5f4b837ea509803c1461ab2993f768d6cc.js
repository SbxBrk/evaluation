
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint16Array([14,[14,14]]);
FuzzerInjectionPoint(2);
v4.toSorted();
FuzzerInjectionPoint(3);