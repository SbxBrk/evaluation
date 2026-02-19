
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    class C5 extends C4 {

    }
FuzzerInjectionPoint(6);
    return 128 ** (C5 >> C5);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
f0(v9, v9, v9);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();