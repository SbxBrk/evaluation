
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0n;
FuzzerInjectionPoint(2);
v1 **= 499950399n;
FuzzerInjectionPoint(3);