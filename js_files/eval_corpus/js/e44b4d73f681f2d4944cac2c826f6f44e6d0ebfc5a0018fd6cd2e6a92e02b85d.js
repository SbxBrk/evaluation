
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
([Int8Array]).unshift(Float64Array);
FuzzerInjectionPoint(2);