
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v3 = 0; v3 < 100; v3++) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v4.o();
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
        e6.stack = e6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);