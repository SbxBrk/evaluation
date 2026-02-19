
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(491);
FuzzerInjectionPoint(2);
v3.set("buffer");
FuzzerInjectionPoint(3);
v3.toSorted();
FuzzerInjectionPoint(4);