
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(2423);
FuzzerInjectionPoint(2);
v2["indexOf"](...[73556076]);
FuzzerInjectionPoint(3);