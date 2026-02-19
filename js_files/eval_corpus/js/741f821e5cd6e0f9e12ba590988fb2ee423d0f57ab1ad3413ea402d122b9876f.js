
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v5 = new C4();
FuzzerInjectionPoint(5);
    const v6 = v5.constructor;
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
    new v6(a1, v5, f0);
FuzzerInjectionPoint(8);
    return C4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f0();
FuzzerInjectionPoint(11);
const v10 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v10, v9, v10);