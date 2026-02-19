
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 ^ a3;
FuzzerInjectionPoint(3);
    const v5 = v4 - v4;
FuzzerInjectionPoint(4);
    class C6 {

    }
FuzzerInjectionPoint(6);
    const t5 = C6.constructor;
FuzzerInjectionPoint(7);
    return t5(v5);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();