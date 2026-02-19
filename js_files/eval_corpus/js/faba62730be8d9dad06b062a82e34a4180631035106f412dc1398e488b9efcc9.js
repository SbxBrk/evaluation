
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,0,13,12897,-4096];
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    delete v0[v2];
FuzzerInjectionPoint(4);
    v0[256] = 256;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);