
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(1000);
FuzzerInjectionPoint(2);
v3[4] = 8;
FuzzerInjectionPoint(3);
v3.toSorted();
FuzzerInjectionPoint(4);