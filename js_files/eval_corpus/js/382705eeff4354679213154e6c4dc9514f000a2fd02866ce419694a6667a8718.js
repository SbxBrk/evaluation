
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870888,-1115];
FuzzerInjectionPoint(2);
const v1 = [2,-652];
FuzzerInjectionPoint(3);
v1[10] >>= v0;
FuzzerInjectionPoint(4);
for (const v2 in v1) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);