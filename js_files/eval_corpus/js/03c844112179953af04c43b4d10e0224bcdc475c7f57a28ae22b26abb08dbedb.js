
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/[I0(?<a>.)\k<a>]/i;
FuzzerInjectionPoint(2);