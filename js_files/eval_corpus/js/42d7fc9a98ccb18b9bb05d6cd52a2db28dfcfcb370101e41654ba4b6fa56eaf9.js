
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (11) {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        Symbol.toPrimitive;
FuzzerInjectionPoint(4);
        const v11 = {

            [Uint8ClampedArray](a8, a9, a10) {
FuzzerInjectionPoint(6);
            },

        };
FuzzerInjectionPoint(8);
        return 11;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v12 = f1(f1, f1);
FuzzerInjectionPoint(11);
    f1(v12, v12);
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    f1(11, f1);
FuzzerInjectionPoint(14);
}