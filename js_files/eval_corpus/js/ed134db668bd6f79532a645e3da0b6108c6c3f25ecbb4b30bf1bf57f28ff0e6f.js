
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        const v5 = { __proto__: a3, ...a3 };
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2(f2, 1000000000000.0);
FuzzerInjectionPoint(7);
    return 1000000000000.0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);