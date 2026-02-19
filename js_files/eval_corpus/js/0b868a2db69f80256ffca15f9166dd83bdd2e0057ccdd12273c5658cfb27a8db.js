
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = -256n >> -10071n;
FuzzerInjectionPoint(2);
v2++;
FuzzerInjectionPoint(3);
v2 << -256n;
FuzzerInjectionPoint(4);