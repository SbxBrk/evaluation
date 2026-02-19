
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
v2.constructor;
FuzzerInjectionPoint(3);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(4);