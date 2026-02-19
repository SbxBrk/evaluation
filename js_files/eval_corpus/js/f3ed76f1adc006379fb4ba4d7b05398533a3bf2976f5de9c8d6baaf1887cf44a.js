
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(8);
FuzzerInjectionPoint(2);
v3["indexOf"](15, 15);
FuzzerInjectionPoint(3);