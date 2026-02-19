
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 16n >> 16n;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);