
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1e-15;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
Math.log1p(v1);
FuzzerInjectionPoint(4);