
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = gc.bind(gc);
FuzzerInjectionPoint(2);
gc({ execution: "async" }).then(v1);
FuzzerInjectionPoint(3);