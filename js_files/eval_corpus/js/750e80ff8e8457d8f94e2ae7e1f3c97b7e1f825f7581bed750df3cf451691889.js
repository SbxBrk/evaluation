
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -9007199254740992n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const t1 = (4294967296).constructor;
FuzzerInjectionPoint(4);
t1(v0);
FuzzerInjectionPoint(5);