
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    C5 >>= C5;
FuzzerInjectionPoint(7);
    const t6 = 13;
FuzzerInjectionPoint(8);
    t6.b = (4.0 / (-7 & C5)) << C5;
FuzzerInjectionPoint(9);
    return -7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();