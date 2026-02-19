
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -256n >> -256n;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
let v3 = v1 / -256n;
FuzzerInjectionPoint(4);
v3++;
FuzzerInjectionPoint(5);