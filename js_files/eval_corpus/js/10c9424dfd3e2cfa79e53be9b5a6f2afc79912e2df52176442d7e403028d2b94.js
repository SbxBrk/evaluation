
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
let v2 = --v1;
FuzzerInjectionPoint(3);
v2++;
FuzzerInjectionPoint(4);