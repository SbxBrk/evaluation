
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.log10();
FuzzerInjectionPoint(3);
    Number.isFinite(Math);
FuzzerInjectionPoint(4);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(5);
        try { new Array(v5); } catch (e) {}
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f9(a1, f0, f0);
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0(f0, f0, v15);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v15, f0, f0);
FuzzerInjectionPoint(15);