
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
let v2 = 1;
FuzzerInjectionPoint(4);
v2++;
FuzzerInjectionPoint(5);
v0.toFixed(v2);
FuzzerInjectionPoint(6);