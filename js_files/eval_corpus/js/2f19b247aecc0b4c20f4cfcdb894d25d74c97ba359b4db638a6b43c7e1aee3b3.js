
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(2);
const v5 = v4.then();
FuzzerInjectionPoint(3);
const v6 = gc();
FuzzerInjectionPoint(4);
v4.then(v5, v6, v6, v5, v6);
FuzzerInjectionPoint(5);