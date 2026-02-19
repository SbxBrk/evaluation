
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(5);
FuzzerInjectionPoint(2);
({}).constructor.freeze(v2);
FuzzerInjectionPoint(3);
const v6 = { ...v2 };
FuzzerInjectionPoint(4);