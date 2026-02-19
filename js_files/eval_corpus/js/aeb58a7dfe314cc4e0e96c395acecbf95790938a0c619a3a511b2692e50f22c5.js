
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v6 = 37918n / 37918n;
FuzzerInjectionPoint(4);
    class C7 {

    }
FuzzerInjectionPoint(6);
    C7.bind(v6);
FuzzerInjectionPoint(7);
    return C7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f0(f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(f0, v9, f0);