
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return Number.isFinite(Math.fround(a6));
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f4(f4, f4());
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v14 = f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v14, v14, f0);
FuzzerInjectionPoint(11);