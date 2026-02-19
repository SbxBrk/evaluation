
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
(4294967296).toExponential(v0);
FuzzerInjectionPoint(4);