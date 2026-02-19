
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        try { BigInt.asIntN(16, BigInt); } catch (e) {}
FuzzerInjectionPoint(5);
        return f7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v10 = f7();
FuzzerInjectionPoint(8);
    v10();
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(10);
    v10();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(13);
new F0();
FuzzerInjectionPoint(14);