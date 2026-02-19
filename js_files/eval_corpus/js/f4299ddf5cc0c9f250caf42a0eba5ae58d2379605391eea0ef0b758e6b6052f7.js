
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ({}).__proto__;
FuzzerInjectionPoint(2);
t0.length = 10;
FuzzerInjectionPoint(3);
for (const v4 in [-38563,9007199254740992,-1178078692,2,-10,-13]) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);