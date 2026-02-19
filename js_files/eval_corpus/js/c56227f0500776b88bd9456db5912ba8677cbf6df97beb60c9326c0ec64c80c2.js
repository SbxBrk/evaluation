
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(3);
        [WeakMap,...v0];
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
} catch(e3) {
FuzzerInjectionPoint(6);
} finally {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);