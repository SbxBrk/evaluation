
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(987);
FuzzerInjectionPoint(2);
v3.includes(268435441);
FuzzerInjectionPoint(3);