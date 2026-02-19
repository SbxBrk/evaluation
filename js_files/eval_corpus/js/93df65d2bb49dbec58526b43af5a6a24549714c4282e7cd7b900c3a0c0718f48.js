
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -256n >> -256n;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
(v1 * v1) % v1;
FuzzerInjectionPoint(4);