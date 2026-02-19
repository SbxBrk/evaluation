
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
([NaN,1000.0,0.7305464390424063]).unshift();
FuzzerInjectionPoint(2);