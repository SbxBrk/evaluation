
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 7n ^ 7n;
FuzzerInjectionPoint(2);
let v2 = -1n;
FuzzerInjectionPoint(3);
v2 **= v1;
FuzzerInjectionPoint(4);