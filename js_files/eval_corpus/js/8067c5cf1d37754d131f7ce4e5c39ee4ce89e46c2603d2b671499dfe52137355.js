
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9007199254740992n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
let v2 = v0 * v0;
FuzzerInjectionPoint(4);
const v3 = v2--;
FuzzerInjectionPoint(5);
v3 / v3;
FuzzerInjectionPoint(6);