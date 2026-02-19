
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -2.220446049250313e-16;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
v1.toExponential(60);
FuzzerInjectionPoint(4);