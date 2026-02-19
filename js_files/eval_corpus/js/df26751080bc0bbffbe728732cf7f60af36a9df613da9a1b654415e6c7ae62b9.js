
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(64);
FuzzerInjectionPoint(2);
v3[16] = v3;
FuzzerInjectionPoint(3);
v3.set("buffer");
FuzzerInjectionPoint(4);
v3.toSorted();
FuzzerInjectionPoint(5);