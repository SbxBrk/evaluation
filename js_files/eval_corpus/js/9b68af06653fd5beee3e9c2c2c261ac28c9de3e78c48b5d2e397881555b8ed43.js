
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Array, { deleteProperty: Array });
FuzzerInjectionPoint(2);
delete v3[12];
FuzzerInjectionPoint(3);