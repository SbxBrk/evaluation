
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = gc({ execution: "async" });
FuzzerInjectionPoint(2);
v3.then();
FuzzerInjectionPoint(3);
v3.finally();
FuzzerInjectionPoint(4);