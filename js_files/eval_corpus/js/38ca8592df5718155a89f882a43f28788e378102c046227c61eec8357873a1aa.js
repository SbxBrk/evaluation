
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = gc({ execution: "async", type: "minor" });

const t0 = d8.test.FastCAPI;

new t0();

gc(v6);