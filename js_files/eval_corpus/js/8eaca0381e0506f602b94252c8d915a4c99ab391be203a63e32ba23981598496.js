
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 7n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
let v2 = -1n;
FuzzerInjectionPoint(4);
v2 **= v0;
FuzzerInjectionPoint(5);