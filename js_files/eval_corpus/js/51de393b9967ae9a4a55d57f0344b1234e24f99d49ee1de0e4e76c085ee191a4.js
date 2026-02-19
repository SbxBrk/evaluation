
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    for (const v2 of f0()) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
} catch(e3) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);