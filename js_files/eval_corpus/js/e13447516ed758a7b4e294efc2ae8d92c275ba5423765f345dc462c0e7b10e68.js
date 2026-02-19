
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(Float64Array.from([-62875,-1,9223372036854775807,-40751]));
FuzzerInjectionPoint(2);