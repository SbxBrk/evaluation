
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v9 = Math.fround(a6);
FuzzerInjectionPoint(4);
        Number(Math);
FuzzerInjectionPoint(5);
        return Number.isFinite(v9);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4(f4, f4());
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
const v16 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v15, v16, v16);
FuzzerInjectionPoint(14);