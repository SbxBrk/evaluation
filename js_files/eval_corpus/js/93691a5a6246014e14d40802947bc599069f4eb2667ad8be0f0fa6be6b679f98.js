
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -44881n >> -44881n;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
let v3 = v1 * v1;
FuzzerInjectionPoint(4);
v3--;
FuzzerInjectionPoint(5);
v3 % v1;
FuzzerInjectionPoint(6);