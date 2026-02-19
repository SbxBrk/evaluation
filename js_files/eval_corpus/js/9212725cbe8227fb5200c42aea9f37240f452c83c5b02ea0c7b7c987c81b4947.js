
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(2);
FuzzerInjectionPoint(2);
const v5 = new Int32Array(3124);
FuzzerInjectionPoint(3);
v2["indexOf"](...v5);
FuzzerInjectionPoint(4);