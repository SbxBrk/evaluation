
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        [WeakMap,WeakMap,...[WeakMap,...v0],v0,...WeakMap];
FuzzerInjectionPoint(4);
    } catch(e4) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);