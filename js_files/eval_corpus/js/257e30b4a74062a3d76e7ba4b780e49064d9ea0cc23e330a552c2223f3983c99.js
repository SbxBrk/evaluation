
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v4 = Math.trunc();
FuzzerInjectionPoint(3);
    const v5 = [-865879.4747004735];
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        v5[9] ^= v4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6();
FuzzerInjectionPoint(8);
    f6();
FuzzerInjectionPoint(9);
    const v9 = {};
FuzzerInjectionPoint(10);
    try { v9.entries(); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);