
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint32Array.bind(Uint32Array, Uint32Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(2);
gc({ execution: "async" }).then(9, v1);
FuzzerInjectionPoint(3);