
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try {
FuzzerInjectionPoint(5);
    for (const v3 of f0()) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
} catch(e4) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);