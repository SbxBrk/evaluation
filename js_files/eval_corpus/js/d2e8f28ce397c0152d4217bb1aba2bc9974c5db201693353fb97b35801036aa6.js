
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v9 = Math.max(a6, a6);
FuzzerInjectionPoint(4);
        v9 & v9;
FuzzerInjectionPoint(5);
        return eval(a5);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f4();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v15 = f0(f0(), f0, f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(f0, f0, v15);
FuzzerInjectionPoint(12);