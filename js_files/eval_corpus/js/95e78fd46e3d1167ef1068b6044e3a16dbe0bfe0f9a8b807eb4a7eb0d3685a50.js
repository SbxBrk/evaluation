
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        try { BigInt.asIntN(16, BigInt); } catch (e) {}
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const t5 = f5();
FuzzerInjectionPoint(7);
    return t5();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0, f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);