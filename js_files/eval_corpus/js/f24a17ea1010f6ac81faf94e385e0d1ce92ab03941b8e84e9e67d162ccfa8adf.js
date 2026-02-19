
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v8 = Math.fround(3.593948055890889e+307);
FuzzerInjectionPoint(4);
        Math[3.593948055890889e+307] ^= -600898013;
FuzzerInjectionPoint(5);
        3.593948055890889e+307 + v8;
FuzzerInjectionPoint(6);
        return a3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);