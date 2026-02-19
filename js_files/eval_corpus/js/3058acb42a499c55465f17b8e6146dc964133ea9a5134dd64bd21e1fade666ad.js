
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(Float32Array);
FuzzerInjectionPoint(2);
v2[109] = Float32Array;
FuzzerInjectionPoint(3);
v2.includes(-16887n, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(4);