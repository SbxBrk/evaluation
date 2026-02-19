
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -44881n >> -44881n;
FuzzerInjectionPoint(2);
let v2 = v1 * v1;
FuzzerInjectionPoint(3);
v2--;
FuzzerInjectionPoint(4);
v2 % v1;
FuzzerInjectionPoint(5);