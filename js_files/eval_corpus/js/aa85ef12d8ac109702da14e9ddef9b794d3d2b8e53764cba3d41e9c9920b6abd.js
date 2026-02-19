
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.expm1();
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        a7 == a7;
FuzzerInjectionPoint(5);
        return a7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6();
FuzzerInjectionPoint(8);
    f6(v5);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f0();
FuzzerInjectionPoint(12);
const v14 = f0(v13, f0, v13);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0, v14, v14);
FuzzerInjectionPoint(15);