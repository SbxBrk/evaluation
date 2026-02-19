
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.expm1(a2);
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        return f6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C8 extends f6 {

    }
FuzzerInjectionPoint(8);
    v5 - v5;
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();