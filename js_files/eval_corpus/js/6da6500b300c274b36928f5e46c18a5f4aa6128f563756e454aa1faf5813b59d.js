
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
v0.toFixed(10);
FuzzerInjectionPoint(4);