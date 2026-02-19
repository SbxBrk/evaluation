
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "valueOf";
FuzzerInjectionPoint(2);
[...v0] = "-2147483649";
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);