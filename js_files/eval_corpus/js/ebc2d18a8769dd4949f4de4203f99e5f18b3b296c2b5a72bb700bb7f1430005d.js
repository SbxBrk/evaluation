
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v2 = new Int16Array(2147483647);
FuzzerInjectionPoint(3);
    for (const v3 in v2) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
} catch(e4) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);