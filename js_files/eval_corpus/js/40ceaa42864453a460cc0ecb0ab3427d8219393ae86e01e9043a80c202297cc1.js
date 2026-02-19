
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -5n;
FuzzerInjectionPoint(2);
v1 **= 1n;
FuzzerInjectionPoint(3);