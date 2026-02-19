
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (const v6 in F0) {
FuzzerInjectionPoint(5);
    v6[v6] /= 4096;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);