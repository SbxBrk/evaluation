
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v2 in { [undefined]: undefined, c: undefined }) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v5 = Uint8Array.apply;
FuzzerInjectionPoint(4);
        try { v5(); } catch (e) {}
FuzzerInjectionPoint(5);
        return v5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);