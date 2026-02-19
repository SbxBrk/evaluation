
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    let v1 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            [WeakMap,...v0];
FuzzerInjectionPoint(6);
        } catch(e4) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        v1++;
FuzzerInjectionPoint(9);
    } while (v1 < 6)
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);