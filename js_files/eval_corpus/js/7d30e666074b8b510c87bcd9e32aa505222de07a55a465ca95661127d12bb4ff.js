
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -26149n >> -26149n;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
let v3 = v1 * v1;
FuzzerInjectionPoint(4);
v3--;
FuzzerInjectionPoint(5);
v3 % v1;
FuzzerInjectionPoint(6);