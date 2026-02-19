
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(498);
FuzzerInjectionPoint(2);
v3["indexOf"](8, ...[536870912,4]);
FuzzerInjectionPoint(3);